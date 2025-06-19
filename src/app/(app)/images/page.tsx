
"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { PageWrapper } from "@/components/layout/page-wrapper";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ImagesPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const { toast } = useToast();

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

  return (
    <PageWrapper title="Manage Images">
      <Card className="shadow-lg max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline flex items-center">
            <UploadCloud className="mr-2 h-5 w-5" /> Upload an Image
          </CardTitle>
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
    </PageWrapper>
  );
}
