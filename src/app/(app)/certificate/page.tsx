import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Award, Star } from "lucide-react";
import { AppLogo } from "@/components/app-logo";

export default function CertificatePage() {
    const isCompleted = true; // This would be dynamic based on user progress
    
    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-4">
                 <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">
                        Certificate of Contribution
                    </h1>
                    <p className="text-muted-foreground">
                        Celebrating 30 hours of intergenerational connection and mentorship.
                    </p>
                </div>
                <Button>
                    <Download className="mr-2" />
                    Download PDF
                </Button>
            </div>

            <Card className="overflow-hidden">
                <div className="p-8 bg-background relative">
                     {/* Decorative elements */}
                    <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-primary/50 rounded-tl-lg"></div>
                    <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-primary/50 rounded-br-lg"></div>

                    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                        <AppLogo />
                        
                        <p className="text-sm uppercase tracking-widest text-muted-foreground">Certificate of Completion</p>

                        <p className="text-lg">This certificate is proudly presented to</p>
                        
                        <h2 className="text-4xl font-bold font-headline text-primary">
                            Youthful Coder
                        </h2>

                        <p className="max-w-md mx-auto">
                            For successfully completing 30 hours of learning, sharing, and connecting with different generations. Your dedication to bridging the generational gap is an inspiration.
                        </p>

                        <div className="flex items-center gap-2 text-yellow-500 pt-4">
                            <Star />
                            <Star />
                            <Star />
                            <Star />
                            <Star />
                        </div>

                        <div className="flex justify-between w-full max-w-lg pt-8">
                            <div className="text-center">
                                <p className="font-semibold border-b-2 border-dashed">Eleanor Vance</p>
                                <p className="text-xs text-muted-foreground">Senior Mentor</p>
                            </div>
                             <div className="text-center">
                                <p className="font-semibold border-b-2 border-dashed">Generations Connect</p>
                                <p className="text-xs text-muted-foreground">Issued on {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}
