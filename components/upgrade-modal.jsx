"use client";

import { Check, Crown, Loader2, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useConvexQuery } from "@/hooks/use-convex-query";
import { toast } from "sonner";

export default function UpgradeModal({ isOpen, onClose, trigger = "limit" }) {
  const { data: currentUser } = useConvexQuery(api.users.getCurrentUser);
  const upgradeToPro = useMutation(api.users.upgradeToPro);

  const isPro = currentUser?.isPro ?? false;

  const handleUpgrade = async () => {
    try {
      await upgradeToPro();
      toast.success("Welcome to Pro! All features unlocked.");
      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to upgrade");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-6 h-6 text-purple-500" />
            <DialogTitle className="text-2xl">Pricing Plans</DialogTitle>
          </div>
          <DialogDescription>
            {trigger === "header" && "Create Unlimited Events with Pro! "}
            {trigger === "limit" && "You've reached your free event limit. "}
            {trigger === "color" && "Custom theme colors are a Pro feature. "}
            Unlock unlimited events and premium features!
          </DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6 py-4">
          {/* Free Plan */}
          <Card className="relative p-6">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">₹0</span>
                <span className="text-sm text-muted-foreground">forever</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "1 free event",
                "Basic theme colors",
                "QR check-in",
                "Event dashboard",
                "Community support",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" className="w-full" disabled>
              Current Plan
            </Button>
          </Card>

          {/* Pro Plan */}
          <Card className="relative p-6 border-purple-500 shadow-lg shadow-purple-500/10">
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-linear-to-r from-pink-500 to-orange-500 gap-1 text-white">
              <Sparkles className="w-3 h-3" />
              Popular
            </Badge>

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold mb-2">Pro</h3>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-4xl font-bold">₹499</span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                "Unlimited events",
                "Custom theme colors",
                "QR check-in & scanning",
                "Advanced event dashboard",
                "AI event generation",
                "Priority support",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="default"
              className="w-full"
              disabled={isPro}
              onClick={handleUpgrade}
            >
              {isPro ? "Already Pro" : "Upgrade to Pro"}
            </Button>
          </Card>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            {isPro ? "Close" : "Maybe Later"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
