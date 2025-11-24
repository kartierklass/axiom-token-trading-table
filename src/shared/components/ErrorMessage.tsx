interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="text-red-600 text-sm font-medium" role="alert">
      {message}
    </div>
  );
}
