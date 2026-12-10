// NIK wordmark, vector-traced from the brand logo.
export default function Logo({ className = "", title = "NIK" }) {
  return (
    <svg
      className={className}
      viewBox="325 408 908 200"
      role="img"
      aria-label={title}
      fill="currentColor"
    >
      <path d="M330 603 L400 460 C415 430 440 412 470 412 L510 412 C535 412 555 422 570 435 L672 528 L722 415 L800 415 L722 603 L660 603 C645 603 632 598 625 590 L525 495 C515 486 505 482 495 482 C480 482 468 490 463 500 L413 603 Z" />
      <path d="M740 603 L817 415 L893 415 L817 603 Z" />
      <path d="M836 603 L910 415 L987 415 L953 500 L1108 415 L1228 415 L1038 510 L1188 603 L1054 603 L945 520 L912 603 Z" />
    </svg>
  );
}
