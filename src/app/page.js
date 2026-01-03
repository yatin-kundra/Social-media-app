
"use client"; 

import FormCard from "@/components/postFormCard";
import PostCard from "@/components/postCard";
import PageLayout from "@/components/PageLayout";
import LoginPage from '@/pages/login';


export default function Home() {
  
      return(<PageLayout>
        <FormCard />
        <PostCard />
      </PageLayout>)

}

