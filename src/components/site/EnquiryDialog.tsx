import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useStore } from "@/lib/store";

import { EnquiryForm } from "./EnquiryForm";

export function EnquiryDialog() {
  const { enquiryOpen, enquiryTarget, closeEnquiry } = useStore();
  return (
    <Dialog open={enquiryOpen} onOpenChange={(open) => (open ? undefined : closeEnquiry())}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto rounded-lg bg-card p-5 sm:p-8">
        <DialogHeader>
          <p className="eyebrow">{enquiryTarget ? "Product Enquiry" : "Wholesale Enquiry"}</p>
          <DialogTitle className="font-display text-3xl font-medium">Enquiry Now</DialogTitle>
          <DialogDescription>Share your requirement and we will get back with availability and pricing.</DialogDescription>
        </DialogHeader>
        {enquiryOpen ? <EnquiryForm target={enquiryTarget} onDone={closeEnquiry} idPrefix="dlg" /> : null}
      </DialogContent>
    </Dialog>
  );
}
