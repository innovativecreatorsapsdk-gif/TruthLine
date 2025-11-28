import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface FloatingChatButtonProps {
  onClick: () => void;
}

export function FloatingChatButton({ onClick }: FloatingChatButtonProps) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <Button
        size="icon"
        className="w-14 h-14 rounded-full shadow-xl hover:shadow-2xl transition-shadow"
        onClick={onClick}
        data-testid="button-open-chat"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
      <motion.div
        className="absolute inset-0 rounded-full bg-primary"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ zIndex: -1 }}
      />
    </motion.div>
  );
}
