'use client'
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Dashboard = () => {
    const openToast = () => {
        toast("This is a toast notification", {
            duration: 2000,
        });
    }
    return (
        <div>
            <h1>Dashboard Page</h1>
            <Button variant="default" onClick={openToast}>
                Show Toast
            </Button>
        </div>
    )
}

export default Dashboard