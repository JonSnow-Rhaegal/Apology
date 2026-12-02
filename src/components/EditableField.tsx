import { Pencil } from 'lucide-react';
import { useScrapbook } from '../context/ScrapbookContext';

interface EditableFieldProps {
  value: string;
  placeholder: string;
  onChange: (next: string) => void;
  multiline?: boolean;
  rows?: number;
  className?: string;
  inputClassName?: string;
  ariaLabel: string;
}

export function EditableField({
  value,
  placeholder,
  onChange,
  multiline = false,
  rows = 3,
  className = '',
  inputClassName = '',
  ariaLabel,
}: EditableFieldProps) {
  const { isEditMode, setIsEditMode } = useScrapbook();
  const isEmpty = !value.trim();

  if (isEditMode) {
    if (multiline) {
      return (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          aria-label={ariaLabel}
          className={`w-full rounded-lg border border-dashed border-[#B62842]/50 bg-[#FFF2DF]/90 px-3 py-2 text-[#160C10] placeholder:text-[#75172B]/50 focus:border-[#75172B] focus:outline-none focus:ring-2 focus:ring-[#D99BA9]/50 transition-colors resize-y ${inputClassName}`}
        />
      );
    }
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={`w-full rounded-lg border border-dashed border-[#B62842]/50 bg-[#FFF2DF]/90 px-3 py-1.5 text-[#160C10] placeholder:text-[#75172B]/50 focus:border-[#75172B] focus:outline-none focus:ring-2 focus:ring-[#D99BA9]/50 transition-colors ${inputClassName}`}
      />
    );
  }

  return (
    <div className={`group relative ${className}`}>
      {isEmpty ? (
        <button
          type="button"
          onClick={() => setIsEditMode(true)}
          className="w-full text-left rounded-lg border border-dashed border-[#75172B]/25 bg-[#F5EADB]/50 px-3 py-2.5 text-[#75172B]/65 italic hover:border-[#B62842]/50 hover:bg-[#FFF2DF]/80 transition-colors cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 text-xs not-italic font-sans font-medium text-[#B62842] mr-2">
            <Pencil className="w-3.5 h-3.5" />
            Tap to write:
          </span>
          <span className="whitespace-pre-line">{placeholder}</span>
        </button>
      ) : (
        <p className="whitespace-pre-line">{value}</p>
      )}
    </div>
  );
}
