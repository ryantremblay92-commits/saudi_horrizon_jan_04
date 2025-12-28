import { MessageCircle } from "lucide-react"
import { Button } from "./ui/button"

export function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
      <div className="container flex h-14 items-center justify-between px-6">
        <p className="mx-6 text-sm text-muted-foreground">
          © 2024 Saudi Horizon. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.open('https://wa.me/971501234567', '_blank')}
            className="text-green-600 hover:text-green-700"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp Support
          </Button>
        </div>
      </div>
    </footer>
  )
}