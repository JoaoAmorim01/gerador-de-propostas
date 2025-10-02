"use client";

import * as React from "react";

const Label = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label ref={ref} className={`font-sans text-sm font-semibold ${className}`} {...props} />
));
Label.displayName = "Label";

export { Label };