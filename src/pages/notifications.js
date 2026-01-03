import PageLayout from "@/components/PageLayout";
import Avatar from "@/components/avatar";
import Card from "@/components/card";
import Link from "next/link";

export default function NotificationPage() {
    
    return(
        <PageLayout>
             <h1 className="text-5xl mb-4 text-gray-300">Notifications</h1>
             <Card noPadding={true}>
                <div>
                <div className="flex gap-3 items-center border-b border-b-gray-200 p-4 ">
                <Link href="/profile"><Avatar/></Link>
                <div> <Link href="/profile" className="font-semibold mr-1 hover:underline">Damon salvatore</Link>
                 liked 
                    <Link href="/profile/photos" className="text-socialBlue hover:underline ml-1">your Photo</Link> </div>
                </div>

                <div className="flex gap-3 items-center border-b border-b-gray-200 p-4 ">
                <Link href="/profile"><Avatar/></Link>
                <div> <Link href="/profile" className="font-semibold mr-1 hover:underline">Damon salvatore</Link>
                 liked 
                    <Link href="/profile/photos" className="text-socialBlue hover:underline ml-1">your Photo</Link> </div>
                </div>

                <div className="flex gap-3 items-center border-b border-b-gray-200 p-4 ">
                <Link href="/profile"><Avatar/></Link>
                <div> <Link href="/profile" className="font-semibold mr-1 hover:underline">Damon salvatore</Link>
                 liked 
                    <Link href="/profile/photos" className="text-socialBlue hover:underline ml-1">your Photo</Link> </div>
                </div>
                </div>
             </Card>
        </PageLayout>
    )
}