import { Button } from "@/booking/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/booking/components/ui/dialog";
import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage
} from "@/booking/components/ui/form";
import { Input } from "@/booking/components/ui/input";
import { Label } from "@/booking/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { Textarea } from "@/booking/components/ui/textarea";
import { FileText, PlusCircle, Upload, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { toast } from "react-toastify";

// Define the EPK type
type EPKType = "Full EPK" | "Press Kit" | "Tour EPK";

interface EPKFormData {
  artistName: string;
  genre: string;
  bio: string;
  type: EPKType;
  socialMedia: {
    instagram: string;
    twitter: string;
    youtube: string;
  };
  musicLinks: {
    spotify: string;
    appleMusic: string;
    soundCloud: string;
  };
  contact: {
    bookingAgent: string;
    email: string;
    phone: string;
  };
}

interface CreateEPKDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultFormData: EPKFormData = {
  artistName: "",
  genre: "",
  bio: "",
  type: "Full EPK",
  socialMedia: {
    instagram: "",
    twitter: "",
    youtube: "",
  },
  musicLinks: {
    spotify: "",
    appleMusic: "",
    soundCloud: "",
  },
  contact: {
    bookingAgent: "",
    email: "",
    phone: "",
  },
};

interface FormErrors {
  artistName?: string;
  genre?: string;
  contact?: {
    email?: string;
  };
}

export function CreateEPKDialog({ open, onOpenChange }: CreateEPKDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [formData, setFormData] = useState<EPKFormData>(defaultFormData);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.artistName || formData.artistName.length < 2) {
      newErrors.artistName = "Artist name must be at least 2 characters";
    }
    if (!formData.genre) {
      newErrors.genre = "Genre is required";
    }
    if (formData.contact.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contact.email)) {
      newErrors.contact = { email: "Invalid email address" };
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: string, value: string) => {
    const fieldParts = field.split('.');
    if (fieldParts.length === 1) {
      setFormData((prev) => ({
        ...prev,
        [field]: value
      }));
    } else {
      const [section, key] = fieldParts;
      setFormData((prev) => {
        const sectionData = prev[section as keyof EPKFormData];
        if (sectionData && typeof sectionData === 'object') {
          return {
            ...prev,
            [section]: {
              ...sectionData,
              [key]: value
            }
          };
        }
        return prev;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    console.log("EPK Form submitted:", formData);
    
    toast.success(`${formData.artistName} EPK has been created successfully.`);
    
    onOpenChange(false);
    setFormData(defaultFormData);
    setUploadedImages([]);
  };

  const handleImageUpload = () => {
    const mockImage = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1470&auto=format&fit=crop";
    setUploadedImages([...uploadedImages, mockImage]);
  };

  const removeImage = (index: number) => {
    const newImages = [...uploadedImages];
    newImages.splice(index, 1);
    setUploadedImages(newImages);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">Create New EPK</DialogTitle>
          <DialogDescription>
            Fill out the information below to create a new Electronic Press Kit for your artist.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="media">Media</TabsTrigger>
            <TabsTrigger value="details">Additional Details</TabsTrigger>
          </TabsList>

          <form onSubmit={handleSubmit} className="space-y-6">
            <TabsContent value="basic" className="space-y-4 pt-4">
              <FormItem>
                <FormLabel>Artist Name *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Enter artist name"
                    value={formData.artistName}
                    onChange={(e) => handleInputChange('artistName', e.target.value)}
                  />
                </FormControl>
                {errors.artistName && <FormMessage>{errors.artistName}</FormMessage>}
              </FormItem>

              <FormItem>
                <FormLabel>Genre *</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Rock, Hip Hop, Electronic"
                    value={formData.genre}
                    onChange={(e) => handleInputChange('genre', e.target.value)}
                  />
                </FormControl>
                {errors.genre && <FormMessage>{errors.genre}</FormMessage>}
              </FormItem>

              <FormItem>
                <FormLabel>EPK Type</FormLabel>
                <div className="grid grid-cols-3 gap-2">
                  {["Full EPK", "Press Kit", "Tour EPK"].map((type) => (
                    <Button
                      key={type}
                      type="button"
                      variant={formData.type === type ? "default" : "outline"}
                      className="justify-start h-auto py-3"
                      onClick={() => handleInputChange('type', type as EPKType)}
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      {type}
                    </Button>
                  ))}
                </div>
              </FormItem>

              <FormItem>
                <FormLabel>Artist Bio</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Write a short biography of the artist..." 
                    className="min-h-[120px]"
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                  />
                </FormControl>
                <FormDescription>
                  This will be displayed in the overview section of the EPK.
                </FormDescription>
              </FormItem>

              <div className="flex justify-end">
                <Button type="button" onClick={() => setActiveTab("media")}>
                  Next: Media
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="media" className="space-y-4 pt-4">
              <div className="space-y-4">
                <div>
                  <Label>Promotional Images</Label>
                  <div className="mt-2 p-4 border border-dashed border-border rounded-md">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-4">
                      {uploadedImages.map((img, index) => (
                        <div key={index} className="relative group aspect-video bg-muted rounded-md overflow-hidden">
                          <img src={img} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" type="button" className="w-full" onClick={handleImageUpload}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Images
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">
                      Upload promotional photos for the EPK. Recommended size: 1920x1080px.
                    </p>
                  </div>
                </div>

                <div>
                  <Label>Social Media Links</Label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">Instagram</span>
                      <Input
                        placeholder="@username"
                        value={formData.socialMedia.instagram}
                        onChange={(e) => handleInputChange('socialMedia.instagram', e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">Twitter</span>
                      <Input
                        placeholder="@username"
                        value={formData.socialMedia.twitter}
                        onChange={(e) => handleInputChange('socialMedia.twitter', e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">YouTube</span>
                      <Input
                        placeholder="Channel name or URL"
                        value={formData.socialMedia.youtube}
                        onChange={(e) => handleInputChange('socialMedia.youtube', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Music Links</Label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">Spotify</span>
                      <Input
                        placeholder="Artist Spotify URL"
                        value={formData.musicLinks.spotify}
                        onChange={(e) => handleInputChange('musicLinks.spotify', e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">Apple Music</span>
                      <Input
                        placeholder="Artist Apple Music URL"
                        value={formData.musicLinks.appleMusic}
                        onChange={(e) => handleInputChange('musicLinks.appleMusic', e.target.value)}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-24 text-sm text-muted-foreground">SoundCloud</span>
                      <Input
                        placeholder="Artist SoundCloud URL"
                        value={formData.musicLinks.soundCloud}
                        onChange={(e) => handleInputChange('musicLinks.soundCloud', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={() => setActiveTab("basic")}>
                  Back
                </Button>
                <Button type="button" onClick={() => setActiveTab("details")}>
                  Next: Additional Details
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="details" className="space-y-4 pt-4">
              <div className="space-y-4">
                <div>
                  <Label>Upcoming Shows</Label>
                  <div className="space-y-4 mt-2">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label className="text-xs">Date & Time</Label>
                        <Input type="datetime-local" className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-xs">Venue</Label>
                        <Input placeholder="Venue name" className="mt-1" />
                      </div>
                      <div>
                        <Label className="text-xs">Location</Label>
                        <Input placeholder="City, State" className="mt-1" />
                      </div>
                    </div>
                    <Button variant="outline" type="button" className="w-full">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Another Show
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Contact Information</Label>
                  <div className="space-y-2 mt-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs">Booking Agent</Label>
                        <Input
                          placeholder="Agent name"
                          className="mt-1"
                          value={formData.contact.bookingAgent}
                          onChange={(e) => handleInputChange('contact.bookingAgent', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label className="text-xs">Contact Email</Label>
                        <Input
                          type="email"
                          placeholder="email@example.com"
                          className="mt-1"
                          value={formData.contact.email}
                          onChange={(e) => handleInputChange('contact.email', e.target.value)}
                        />
                        {errors.contact?.email && <FormMessage>{errors.contact.email}</FormMessage>}
                      </div>
                      <div>
                        <Label className="text-xs">Phone</Label>
                        <Input
                          placeholder="(555) 123-4567"
                          className="mt-1"
                          value={formData.contact.phone}
                          onChange={(e) => handleInputChange('contact.phone', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={() => setActiveTab("media")}>
                  Back
                </Button>
                <Button type="submit">Create EPK</Button>
              </div>
            </TabsContent>
          </form>
        </Tabs>

        <DialogFooter className="flex items-center justify-between border-t pt-4 mt-4">
          <div className="text-sm text-muted-foreground">
            Fields marked with * are required
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
