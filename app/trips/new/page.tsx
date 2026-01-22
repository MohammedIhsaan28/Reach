'use client';

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle,CardContent } from "@/components/ui/card";
import { createTrip } from "@/lib/actions/create-trip";
import { UploadButton } from "@/lib/uploadthing";
import { cn } from "@/lib/utils";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import Image from "next/image";
export default function NewTripPage() {
    const [isPending, startTransition] = useTransition();
    const [imageUrl,setImageUrl] = useState<string|null>(null);

    return(
        <div className="max-w-lg mx-auto mt-10">
            <Card>
                <CardHeader>
                    <CardTitle>New Trip</CardTitle>
                    <CardDescription>new trip</CardDescription>
                </CardHeader>

                <CardContent>
                    {/* Form elements will go here */}
                    <form className="space-y-6" action={(formData: FormData) => {
                        if(imageUrl){
                            formData.append('imageUrl', imageUrl);
                        }
                        startTransition(() => {
                            createTrip(formData);
                        })
                    }}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input type='text' name='title' placeholder="Japan trip..." required className={cn('w-full border border-gray-300 px-3 py-2',
                                'rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            )}/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea  name='description' placeholder="Trip description..." required className={cn('w-full border border-gray-300 px-3 py-2',
                                'rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                            )}/>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{' '}Start Date</label>
                                <input type='date' name='startDate'  className={cn('w-full border border-gray-300 px-3 py-2',
                                'rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                                )}/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">{' '}End Date</label>
                                <input type='date' name='endDate'  className={cn('w-full border border-gray-300 px-3 py-2',
                                'rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                                )}/>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="imageUploader" className="mb-2">Trip Image</label>
                            {imageUrl && (
                                <Image src={imageUrl} alt="Trip Image" width={300} height={100} className="w-full mb-4 rounded-md max-h-48 object-cover" />
                            )}
                            <UploadButton 
                            endpoint={'imageUploader'}
                            onClientUploadComplete={(res) => {
                                if(res && res[0].ufsUrl){
                                    setImageUrl(res[0].ufsUrl);
                                    toast.success('Image uploaded successfully!');
                                }
                            }}
                            onUploadError={(err:Error) => {
                                console.error('Upload error: ', err);
                                toast.error('Upload failed. Please try again.');
                            }}
                            />
                        </div>

                        <Button type="submit" disabled={isPending} className="w-full">
                           {isPending ? 'Creating...' : 'Create Trip'}
                        </Button>

                        

                    </form>
                </CardContent>

            </Card>

        </div>
    )
}