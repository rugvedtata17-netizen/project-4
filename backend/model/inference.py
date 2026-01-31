import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import numpy as np
import cv2
import io
import base64
import os

# Define classes (Must match training)
CLASSES = ['Normal', 'Bacterial Pneumonia', 'Viral Pneumonia']

class PneumoniaSystem:
    def __init__(self, model_path='model/pneumonia_resnet18.pth', mock_mode=False):
        self.mock_mode = mock_mode
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        
        if not self.mock_mode and os.path.exists(model_path):
            print(f"Loading model from {model_path}")
            self.model = models.resnet18(pretrained=False)
            num_ftrs = self.model.fc.in_features
            self.model.fc = nn.Linear(num_ftrs, len(CLASSES))
            self.model.load_state_dict(torch.load(model_path, map_location=self.device))
            self.model = self.model.to(self.device)
            self.model.eval()
            
            # Hook for Grad-CAM
            self.gradients = None
            self.activations = None
            
            def backward_hook(module, grad_input, grad_output):
                self.gradients = grad_output[0]
                
            def forward_hook(module, input, output):
                self.activations = output
                
            # Hook the last convolutional layer
            target_layer = self.model.layer4[1].conv2
            target_layer.register_forward_hook(forward_hook)
            target_layer.register_full_backward_hook(backward_hook)
            
        else:
            print("Warning: Model not found or Mock Mode enabled. Using Mock Inference.")
            self.mock_mode = True

        self.transform = transforms.Compose([
            transforms.Resize((224, 224)),
            transforms.ToTensor(),
            transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
        ])

    def predict(self, image_bytes):
        image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
        
        if self.mock_mode:
            return self._mock_predict(image)

        # Preprocess
        input_tensor = self.transform(image).unsqueeze(0).to(self.device)
        
        # Forward pass
        output = self.model(input_tensor)
        probs = torch.nn.functional.softmax(output, dim=1)
        conf, pred_idx = torch.max(probs, 1)
        pred_class = CLASSES[pred_idx.item()]
        
        # Backward pass for Grad-CAM
        self.model.zero_grad()
        output[:, pred_idx].backward()
        
        # Generate Heatmap
        heatmap = self._generate_gradcam(self.gradients, self.activations)
        
        # Superimpose heatmap on original image
        overlay_image = self._overlay_heatmap(image, heatmap)
        
        return {
            "class": pred_class,
            "confidence": float(conf.item()),
            "heatmap": self._image_to_base64(overlay_image)
        }

    def _generate_gradcam(self, gradients, activations):
        pooled_gradients = torch.mean(gradients, dim=[0, 2, 3])
        for i in range(activations.size(1)):
            activations[:, i, :, :] *= pooled_gradients[i]
            
        heatmap = torch.mean(activations, dim=1).squeeze()
        heatmap = np.maximum(heatmap.cpu().detach().numpy(), 0)
        heatmap /= torch.max(torch.tensor(heatmap))
        return heatmap.numpy()

    def _overlay_heatmap(self, image, heatmap):
        image_np = np.array(image)
        heatmap = cv2.resize(heatmap, (image_np.shape[1], image_np.shape[0]))
        heatmap = np.uint8(255 * heatmap)
        heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
        
        combined = cv2.addWeighted(heatmap, 0.4, image_np, 0.6, 0)
        return Image.fromarray(combined)

    def _mock_predict(self, image):
        # Deterministic mock based on simple image properties or random
        import random
        is_sick = random.random() > 0.5
        pred_class = "Bacterial Pneumonia" if is_sick else "Normal"
        confidence = 0.85 + (random.random() * 0.14)
        
        # Create a dummy heatmap (center red blob)
        w, h = image.size
        # Create a simple red circle overlay
        overlay = image.copy().convert("RGBA")
        
        # Need to return a base64 string of the image
        # Let's just draw a red rectangle for "mock" heatmap
        if is_sick:
            from PIL import ImageDraw
            draw = ImageDraw.Draw(overlay)
            draw.rectangle([w//4, h//4, w*3//4, h*3//4], fill=(255, 0, 0, 100))
        
        return {
            "class": pred_class,
            "confidence": confidence,
            "heatmap": self._image_to_base64(overlay.convert("RGB"))
        }

    def _image_to_base64(self, image):
        buffered = io.BytesIO()
        image.save(buffered, format="JPEG")
        return base64.b64encode(buffered.getvalue()).decode('utf-8')
