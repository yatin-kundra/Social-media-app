import PageLayout from "@/components/PageLayout";
import PostCard from "@/components/postCard";

export default function SavedPostsPage() {

    return (
        <PageLayout>
            <h1 className="text-5xl mb-4 text-gray-300">Saved Posts</h1>
            <PostCard/>
            <PostCard/>
            <PostCard/>

        </PageLayout>
    )
}