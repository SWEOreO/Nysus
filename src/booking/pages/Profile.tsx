import { Navbar } from "@/booking/components/layout/Navbar";
import { Sidebar } from "@/booking/components/layout/Sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/booking/components/ui/avatar";
import { Button } from "@/booking/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/booking/components/ui/card";
import { Input } from "@/booking/components/ui/input";
import { ScrollArea } from "@/booking/components/ui/scroll-area";
import { Separator } from "@/booking/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/booking/components/ui/tabs";
import { BadgeCheck, Camera, Mail, MapPin, Phone } from "lucide-react";

export default function Profile() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <ScrollArea className="flex-1">
          <div className="container py-8 max-w-5xl">
            <header className="mb-8 text-center">
              <h1 className="text-3xl font-semibold tracking-tight mb-2">Your Profile</h1>
              <p className="text-muted-foreground">
                Manage your account details and preferences
              </p>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Sidebar */}
              <div className="lg:col-span-4">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <Avatar className="h-24 w-24">
                          <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" />
                          <AvatarFallback className="text-2xl">EN</AvatarFallback>
                        </Avatar>
                        <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                          <Camera size={14} />
                        </Button>
                      </div>
                      <h2 className="text-xl font-semibold flex items-center gap-1">
                        NYSUS Team
                        <BadgeCheck className="h-4 w-4 text-primary" />
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4">Music Management Professional</p>
                      
                      <div className="flex flex-col gap-3 w-full text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Mail className="h-4 w-4" />
                          <span>team@nysus.io</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>+1 (555) 123-4567</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>Los Angeles, CA</span>
                        </div>
                      </div>
                      
                      <Separator className="my-6" />
                      
                      <div className="w-full">
                        <h3 className="font-medium text-sm mb-3 text-left">Account Details</h3>
                        <div className="text-sm flex justify-between mb-2">
                          <span className="text-muted-foreground">Plan:</span>
                          <span className="font-medium">Enterprise</span>
                        </div>
                        <div className="text-sm flex justify-between mb-2">
                          <span className="text-muted-foreground">Member since:</span>
                          <span className="font-medium">Jan 2023</span>
                        </div>
                        <div className="text-sm flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <span className="font-medium text-green-500">Active</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              {/* Main Content */}
              <div className="lg:col-span-8">
                <Tabs defaultValue="personal">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="personal">Personal Information</TabsTrigger>
                    <TabsTrigger value="preferences">Preferences</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="personal" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Personal Information</CardTitle>
                        <CardDescription>
                          Update your personal details and contact information
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">First Name</label>
                            <Input defaultValue="NYSUS" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Last Name</label>
                            <Input defaultValue="Team" />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email Address</label>
                          <Input defaultValue="team@nysus.io" />
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Phone Number</label>
                          <Input defaultValue="+1 (555) 123-4567" />
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Company</label>
                          <Input defaultValue="NYSUS Entertainment" />
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Job Title</label>
                          <Input defaultValue="Music Management Professional" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">City</label>
                            <Input defaultValue="Los Angeles" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">State</label>
                            <Input defaultValue="CA" />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end">
                        <Button>Save Changes</Button>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="preferences" className="mt-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Preferences</CardTitle>
                        <CardDescription>
                          Customize your experience and notification preferences
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="space-y-3">
                          <h3 className="text-sm font-medium">Notifications</h3>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Email Notifications</p>
                              <p className="text-sm text-muted-foreground">Receive emails about your account activity</p>
                            </div>
                            <div className="flex items-center h-5">
                              <input
                                id="email-notifications"
                                aria-describedby="email-notifications-description"
                                name="email-notifications"
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Booking Request Alerts</p>
                              <p className="text-sm text-muted-foreground">Get notified when new booking requests come in</p>
                            </div>
                            <div className="flex items-center h-5">
                              <input
                                id="booking-alerts"
                                aria-describedby="booking-alerts-description"
                                name="booking-alerts"
                                type="checkbox"
                                defaultChecked
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                              />
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm font-medium">Marketing Communications</p>
                              <p className="text-sm text-muted-foreground">Receive updates about new features and promotions</p>
                            </div>
                            <div className="flex items-center h-5">
                              <input
                                id="marketing-comms"
                                aria-describedby="marketing-comms-description"
                                name="marketing-comms"
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                              />
                            </div>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="space-y-3">
                          <h3 className="text-sm font-medium">Appearance</h3>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="flex flex-col items-center space-y-2">
                              <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                                <span className="text-primary-foreground text-xs">A</span>
                              </div>
                              <span className="text-xs">System</span>
                            </div>
                            <div className="flex flex-col items-center space-y-2">
                              <div className="h-10 w-10 rounded-full bg-background border flex items-center justify-center">
                                <span className="text-foreground text-xs">A</span>
                              </div>
                              <span className="text-xs">Light</span>
                            </div>
                            <div className="flex flex-col items-center space-y-2">
                              <div className="h-10 w-10 rounded-full bg-slate-950 flex items-center justify-center">
                                <span className="text-white text-xs">A</span>
                              </div>
                              <span className="text-xs">Dark</span>
                            </div>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div className="space-y-3">
                          <h3 className="text-sm font-medium">Language</h3>
                          <div className="relative">
                            <select
                              id="language"
                              name="language"
                              className="block w-full rounded-md border-gray-300 py-2 pl-3 pr-10 text-base focus:border-primary focus:outline-none focus:ring-primary sm:text-sm bg-background"
                              defaultValue="english"
                            >
                              <option value="english">English</option>
                              <option value="spanish">Spanish</option>
                              <option value="french">French</option>
                              <option value="german">German</option>
                              <option value="japanese">Japanese</option>
                            </select>
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end">
                        <Button>Save Preferences</Button>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
