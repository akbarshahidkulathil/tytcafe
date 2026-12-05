import { cn } from "../utils/cn";

type LogoProps = {
  light?: boolean;
  className?: string;
  markOnly?: boolean;
};

/**
 * The custom hand-drawn TyT mark — two organic capital T's, a rounded lower-case
 * y, and the signature coffee-bean loop tucked into the y's tail, paired with
 * the small rounded CAFE badge.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left T */}
      <path
        d="M52 24C44 9 67 6 88 7C142 10 210 15 268 18C294 20 307 31 306 54C305 79 292 92 266 93C241 94 218 89 199 89C193 90 190 95 190 107C190 159 198 228 201 286C203 324 185 348 159 348C131 348 117 325 119 286C121 230 132 161 135 106C136 93 132 88 122 89C98 92 78 103 54 103C34 103 24 89 23 64C22 41 25 27 42 25C47 24 50 25 52 24Z"
        fill="currentColor"
      />
      {/* Right T */}
      <path
        d="M358 8C414 7 492 12 560 17C586 19 598 31 597 56C596 81 583 94 557 94C533 94 508 87 491 88C483 89 480 95 478 108C471 160 478 230 480 286C482 325 466 348 441 348C414 348 399 325 400 286C401 228 411 160 417 107C419 94 416 88 406 88C384 89 361 101 339 101C317 101 308 88 308 62C308 26 320 9 358 8Z"
        fill="currentColor"
      />
      {/* Lower-case y + coffee-bean tail */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M241 114C268 114 282 129 283 158C284 183 283 207 289 224C295 239 306 247 320 246C337 245 349 229 353 200C356 179 355 159 359 144C364 128 377 120 395 122C419 124 430 141 428 175C425 238 412 316 385 384C359 447 308 478 250 474C202 471 174 443 179 398C184 352 228 327 285 312C303 307 318 307 328 311C336 297 343 280 347 265C348 258 344 254 337 257C314 270 287 283 257 279C220 274 198 242 193 189C189 143 205 114 241 114ZM303 331C308 329 313 332 312 339C307 371 290 403 260 421C239 434 214 438 206 427C202 421 206 413 218 408C251 395 280 374 294 340C296 334 299 332 303 331ZM280 336C285 335 288 339 286 345C275 372 251 391 217 401C204 405 196 401 198 391C202 368 232 346 280 336ZM333 336C341 341 344 356 338 379C325 426 284 456 238 453C224 452 217 446 221 441C224 437 232 438 243 437C278 434 307 409 321 367C325 352 327 339 333 336Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Logo({ light = false, className, markOnly = false }: LogoProps) {
  const color = light ? "text-cream-50" : "text-cocoa-900";

  return (
    <span className={cn("inline-flex select-none items-end", color, className)} aria-label="TYT Cafe">
      <span className="relative inline-flex items-end">
        <LogoMark className="h-[52px] w-auto shrink-0" />
        {!markOnly && (
          <span
            className={cn(
              "-ml-[28px] mb-[5px] rounded-[4px] px-1.5 py-[2.5px] font-sans text-[7.5px] font-bold uppercase leading-none tracking-[0.16em] ring-[2px]",
              light
                ? "bg-cream-100 text-cocoa-900 ring-cocoa-950"
                : "bg-cocoa-900 text-cream-50 ring-cream-50"
            )}
          >
            Cafe
          </span>
        )}
      </span>
    </span>
  );
}
