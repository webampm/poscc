import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';
import { Product, Logo, useStore } from '../store/useStore';
import toast from 'react-hot-toast';

interface ProductDesignerProps {
  product: Product;
  onClose: () => void;
}

export const ProductDesigner: React.FC<ProductDesignerProps> = ({ product, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [canvas, setCanvas] = useState<fabric.Canvas | null>(null);
  const [selectedLogo, setSelectedLogo] = useState<Logo | null>(null);
  const { logos, addToCart } = useStore();

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const fabricCanvas = new fabric.Canvas(canvasRef.current, {
      width: 600,
      height: 400,
      backgroundColor: '#f3f4f6',
    });

    // Load design template
    if (product.design_template) {
      try {
        const template = JSON.parse(product.design_template);
        fabricCanvas.loadFromJSON(template, () => {
          fabricCanvas.renderAll();
        });
      } catch (error) {
        console.error('Error loading template:', error);
      }
    }

    setCanvas(fabricCanvas);

    return () => {
      fabricCanvas.dispose();
    };
  }, [product]);

  // Add logo to canvas
  const addLogoToCanvas = (logo: Logo) => {
    if (!canvas) return;

    fabric.Image.fromURL(logo.file_url, (img) => {
      img.scaleToWidth(150);
      img.set({
        left: 100,
        top: 100,
        selectable: true,
        hasControls: true,
        hasBorders: true,
      });
      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
      toast.success('Logo added to design');
    }, {
      crossOrigin: 'anonymous',
    });
  };

  // Add text to canvas
  const addText = () => {
    if (!canvas) return;

    const text = new fabric.IText('Your Text Here', {
      left: 150,
      top: 150,
      fontSize: 30,
      fill: '#000000',
      fontFamily: 'Arial',
    });
    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.renderAll();
    toast.success('Text added to design');
  };

  // Remove selected object
  const removeSelected = () => {
    if (!canvas) return;
    const activeObject = canvas.getActiveObject();
    if (activeObject) {
      canvas.remove(activeObject);
      canvas.renderAll();
      toast.success('Object removed');
    } else {
      toast.error('Please select an object first');
    }
  };

  // Clear all objects except template areas
  const clearDesign = () => {
    if (!canvas) return;
    const objects = canvas.getObjects();
    objects.forEach((obj: any) => {
      if (obj.selectable !== false) {
        canvas.remove(obj);
      }
    });
    canvas.renderAll();
    toast.success('Design cleared');
  };

  // Add to cart with design
  const handleAddToCart = () => {
    if (!canvas) return;

    const designData = canvas.toJSON();
    addToCart({
      product,
      quantity: 1,
      customDesign: designData,
      price: product.price,
    });
    toast.success('Added to cart!');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
              <p className="text-gray-600">${product.price.toFixed(2)}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Canvas */}
            <div className="lg:col-span-2">
              <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
                <canvas ref={canvasRef} />
              </div>

              {/* Toolbar */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={addText}
                  className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
                >
                  Add Text
                </button>
                <button
                  onClick={removeSelected}
                  className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Remove Selected
                </button>
                <button
                  onClick={clearDesign}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                >
                  Clear All
                </button>
                <button
                  onClick={handleAddToCart}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 ml-auto"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Logos Panel */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Available Logos</h3>
              <div className="space-y-2 max-h-96 overflow-auto">
                {logos.length === 0 ? (
                  <p className="text-gray-500 text-sm">No logos uploaded yet</p>
                ) : (
                  logos.map((logo) => (
                    <div
                      key={logo.id}
                      onClick={() => addLogoToCanvas(logo)}
                      className="border rounded p-3 cursor-pointer hover:bg-gray-50 transition"
                    >
                      <img
                        src={logo.file_url}
                        alt={logo.name}
                        className="w-full h-20 object-contain mb-2"
                      />
                      <p className="text-sm text-gray-700 truncate">{logo.name}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
