"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

// --- Context ---
interface SelectContextValue {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  selectedValue: string;
  displayValue: React.ReactNode;
  setDisplayValue: (value: React.ReactNode) => void;
  handleValueChange: (value: string) => void;
  triggerRef: React.RefObject<HTMLButtonElement>;
  contentId: string;
  labelId: string;
}

const SelectContext = React.createContext<SelectContextValue | null>(null);

const useSelectContext = () => {
  const context = React.useContext(SelectContext);
  if (!context) {
    throw new Error(
      "Select components must be used within a <Select> component.",
    );
  }
  return context;
};

// --- Select (Root Component) ---
interface SelectProps {
  children: React.ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
}

const Select = ({ children, value, onValueChange }: SelectProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedValue, setSelectedValue] = React.useState(value ?? "");
  const [displayValue, setDisplayValue] = React.useState<React.ReactNode>("");
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);

  const contentId = React.useId();
  const labelId = React.useId();

  React.useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  const handleValueChange = (newValue: string) => {
    setSelectedValue(newValue);
    onValueChange?.(newValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        contentRef.current &&
        !contentRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const contextValue: SelectContextValue = {
    isOpen,
    setIsOpen,
    selectedValue,
    displayValue,
    setDisplayValue,
    handleValueChange,
    triggerRef,
    contentId,
    labelId,
  };

  return (
    <SelectContext.Provider value={contextValue}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  );
};

// --- SelectTrigger ---
const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => {
  const { isOpen, setIsOpen, triggerRef, contentId, labelId } = useSelectContext();
  const combinedRef = React.useCallback(
    (node: HTMLButtonElement) => {
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
      (triggerRef as React.MutableRefObject<HTMLButtonElement | null>).current =
        node;
    },
    [ref, triggerRef],
  );

  return (
    <button
      ref={combinedRef}
      type="button"
      role="combobox"
      aria-controls={contentId}
      aria-expanded={isOpen}
      aria-labelledby={labelId}
      data-state={isOpen ? "open" : "closed"}
      onClick={() => setIsOpen(!isOpen)}
      className={`flex h-12 w-full items-center justify-between rounded-none border-2 border-text-dark bg-transparent px-3 py-2 text-lg ring-offset-background placeholder:text-text-dark/50 focus:outline-none focus:ring-2 focus:ring-accent-blue focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
      <ChevronDown className="h-5 w-5 opacity-50" />
    </button>
  );
});
SelectTrigger.displayName = "SelectTrigger";

// --- SelectValue ---
const SelectValue = ({ placeholder }: { placeholder?: string }) => {
  const { displayValue, labelId } = useSelectContext();
  return (
    <span id={labelId}>
      {displayValue || <span className="text-text-dark/50">{placeholder}</span>}
    </span>
  );
};

// --- SelectContent ---
const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { isOpen, contentId } = useSelectContext();
  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      id={contentId}
      role="listbox"
      className={`absolute z-50 mt-2 w-full rounded-lg border-4 border-text-dark bg-card-papiro p-2 shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
SelectContent.displayName = "SelectContent";

// --- SelectItem ---
const SelectItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value: string }
>(({ className, children, value, ...props }, ref) => {
  const { selectedValue, setDisplayValue, handleValueChange } =
    useSelectContext();

  const isSelected = selectedValue === value;

  React.useEffect(() => {
    if (isSelected) {
      setDisplayValue(children);
    }
  }, [isSelected, children, setDisplayValue]);

  return (
    <div
      ref={ref}
      role="option"
      aria-selected={isSelected}
      data-state={isSelected ? "checked" : "unchecked"}
      onClick={() => handleValueChange(value)}
      onKeyDown={(e) => e.key === "Enter" && handleValueChange(value)}
      tabIndex={0}
      className={`relative flex w-full cursor-pointer select-none items-center rounded-sm py-2 pl-2 pr-8 text-lg outline-none focus:bg-accent-blue/20 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
});
SelectItem.displayName = "SelectItem";

export {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
};