import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="max-w-4xl mx-auto">
            <Card>
                <CardHeader className="flex flex-row items-start gap-6">
                    <Avatar className="h-24 w-24">
                        <AvatarImage
                        src="https://picsum.photos/seed/user-avatar/200/200"
                        alt="User Avatar"
                        data-ai-hint="user avatar"
                        />
                        <AvatarFallback>YC</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-4xl font-headline">Youthful Coder</CardTitle>
                            <Button variant="outline" size="sm">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit Profile
                            </Button>
                        </div>
                        <CardDescription>yc@example.com</CardDescription>
                         <div className="mt-4 flex gap-2">
                            <Badge variant="secondary">Tech Enthusiast</Badge>
                            <Badge variant="secondary">Beginner Knitter</Badge>
                            <Badge variant="secondary">Volunteer</Badge>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="mt-4">
                    <h3 className="text-lg font-semibold">About Me</h3>
                    <p className="text-muted-foreground mt-2">
                        I'm a passionate coder eager to learn new things and connect with people from all walks of life. I believe technology can be a powerful tool for bridging gaps and building communities. In my free time, I'm attempting to learn how to knit, inspired by my grandmother's beautiful creations.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
