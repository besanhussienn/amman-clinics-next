'use client';
import {Suspense} from "react"
import { useSearchParams } from "next/navigation";
import SearchResults from "@/components/SearchResults";

 function SearchContent(){
    const searchParams=useSearchParams();
    const selectedSpecialty=searchParams.get("specialty")||"";
    const selectedLocation = searchParams.get("location") || "";

    return(
        <div className="min-h-screen bg-cream-50 pt-10">
        <SearchResults
        specialty={selectedSpecialty}
        location={selectedLocation}
    />
        </div>
    )
}

export default function SearchPage() {
    return (
    <Suspense fallback={<div className="p-6">Loading...</div>}>
        <SearchContent />
    </Suspense>
    );
}