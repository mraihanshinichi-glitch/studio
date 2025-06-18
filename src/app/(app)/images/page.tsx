
"use client";

import { useState, useRef, useEffect, type ChangeEvent, type MouseEvent } from "react";
import Image from "next/image";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UploadCloud, Eraser, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ImagesPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawingContext, setDrawingContext] = useState<CanvasRenderingContext2D | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#000000"; // Default black color
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        setDrawingContext(ctx);
      }
    }
  }, []);

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 5MB.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setUploadedFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearUploadedImage = () => {
    setUploadedImage(null);
    setUploadedFileName(null);
    const fileInput = document.getElementById('image-upload-input') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = ""; // Reset file input
    }
  };

  const startDrawing = (event: MouseEvent<HTMLCanvasElement>) => {
    if (!drawingContext) return;
    const { offsetX, offsetY } = event.nativeEvent;
    drawingContext.beginPath();
    drawingContext.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = (event: MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !drawingContext) return;
    const { offsetX, offsetY } = event.nativeEvent;
    drawingContext.lineTo(offsetX, offsetY);
    drawingContext.stroke();
  };

  const stopDrawing = () => {
    if (!drawingContext) return;
    drawingContext.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (drawingContext && canvasRef.current) {
      drawingContext.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  const handleSaveDrawing = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL("image/png");
      console.log("Drawing saved (data URL):", dataUrl);
      // In a real app, you'd save this dataUrl or send it to a server
      toast({
        title: "Drawing Saved",
        description: "The drawing data URL has been logged to the console.",
      });
    }
  };

  return (
    <PageWrapper title="Manage Images">
      <Tabs defaultValue="upload" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-1/2 mx-auto">
          <TabsTrigger value="upload">
            <UploadCloud className="mr-2 h-4 w-4" /> Upload Image
          </TabsTrigger>
          <TabsTrigger value="draw">
            <Eraser className="mr-2 h-4 w-4" /> Draw Image
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Upload an Image</CardTitle>
              <CardDescription>
                Select an image file from your device (max 5MB).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="image-upload-input" className="sr-only">Upload Image</Label>
                <Input
                  id="image-upload-input"
                  type="file"
                  accept="image/png, image/jpeg, image/gif, image/webp"
                  onChange={handleImageUpload}
                  className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
                />
              </div>
              {uploadedImage && (
                <div className="mt-4 p-4 border rounded-lg bg-muted/30 flex flex-col items-center">
                   <Image
                    src={uploadedImage}
                    alt={uploadedFileName || "Uploaded preview"}
                    width={400}
                    height={300}
                    className="rounded-md object-contain max-h-[300px] w-auto"
                    data-ai-hint="uploaded image"
                  />
                  {uploadedFileName && <p className="text-sm text-muted-foreground mt-2">{uploadedFileName}</p>}
                </div>
              )}
              {!uploadedImage && (
                 <div className="mt-4 p-4 border border-dashed rounded-lg bg-muted/30 flex flex-col items-center justify-center h-[300px]">
                    <UploadCloud className="h-16 w-16 text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">Image preview will appear here.</p>
                 </div>
              )}
            </CardContent>
            <CardFooter>
              <Button onClick={clearUploadedImage} variant="outline" disabled={!uploadedImage}>
                Clear Upload
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="draw" className="mt-6">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Draw an Image</CardTitle>
              <CardDescription>
                Use the canvas below to create a simple drawing.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <canvas
                ref={canvasRef}
                width={500}
                height={300}
                className="border rounded-md bg-white shadow-inner cursor-crosshair"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing} 
                aria-label="Drawing canvas"
              />
               <p className="text-xs text-muted-foreground">
                Click and drag to draw. Default color: Black, Line width: 3px.
              </p>
            </CardContent>
            <CardFooter className="flex justify-end space-x-3">
              <Button onClick={clearCanvas} variant="outline">
                <Eraser className="mr-2 h-4 w-4" /> Clear Canvas
              </Button>
              <Button onClick={handleSaveDrawing}>
                <Save className="mr-2 h-4 w-4" /> Save Drawing
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </PageWrapper>
  );
}
