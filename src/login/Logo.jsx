export function Mountain() {
  return (
    <g fill="currentColor">
      {/* Sunset and mountain */}
        <path d="M284.5 385 A123.2 123.2 0 1 1 496.3 385Z" fill="var(--td-rust)" />
        <circle cx="390.4" cy="322" r="100.8" fill="var(--td-ember)" />
        <circle cx="390.4" cy="322" r="78.4" fill="var(--td-gold)" />
        <path d="M260 400 C281 392 295 370 312 361
          C328 353 334 353 347 338 Q373 308 389 306
          C400 304 405 312 420 302 C433 292 441 280 456 280.5
          C480 280.5 495 306 498 331 L503 426 H260Z" />
        <path d="M482 299 Q489 337 493 409" fill="none"
              stroke="var(--td-cream)" strokeWidth="3" opacity=".35" />
        <path d="M256 409 Q272 401 289 409 T323 409 T357 409 T391 409
          T425 409 T459 409 T493 409 Q501 413 507 413"
          fill="none" stroke="var(--td-cream)" strokeWidth="4.5" />
        <path d="M256 428.4 V280 A134.4 134.4 0 0 1 524.8 280 V428.4Z"
              fill="none" stroke="currentColor" strokeWidth="9.8" />
    </g>
  )
}

export default function Logo() {
  return (
    <svg className="td-login__logo" viewBox="140 140 500 460" role="img"
           aria-label="TradDadz, Squamish, B.C." xmlns="http://www.w3.org/2000/svg">
        <Mountain />
        {/* TradDadz lettering */}
        <path d="M182 481 C173 478 168 482 171 491
          C174 502 155 506 155 492 C155 482 163 474.5 174 474.5
          C187 474.5 213 486 211 478 C207 461 229 463 225 477
          Q223 491 202 486 L188 536 Q187 539 191 540
          Q197 542 191 546 H162 Q155 545 162 540 Q165 540 166 536Z" />
        <path d="M209.5 539 L218 514 C220 507 215 511 213 513
          C205 516 213 498 229 498 Q239 498 236 510
          C250 489 268 499 259 516 C254 526 239 524 244 514
          C247 506 238 509 234 524 Q229 536 233 537
          C240 541 227 548 215 547.5 Q207 547 209.5 539Z" />
        <defs>
          <path id="letter-a" fillRule="evenodd" d="M289.5 538
            C280 553 253 551 260 527 C264 509 281 498 299 498
            C316 498 322 504 315 507 Q314 507 313 511 L307.5 531
            Q306 538 312 534 C319 529 315 546 298 547.5
            Q288 548 289.5 538Z M294 515 C300 493 284 507 280 526
            C276 544 287 539 291 526Z" />
          <path id="letter-d" fillRule="evenodd" d="M359 498.5 L362 488
              C368 467 399 471 392 486 C389 493 381 491 376 486
              C371 482 367 487 371 492 Q378 500 375 510 L369 531
              Q368 538 374 534 C381 529 377 546 360 547.5
              Q350 548 351 538 C340 553 313 551 320 527
              C325 508 341 497 359 498.5Z M355 514
              C362 493 344 508 340 526 C335 545 348 539 352 524Z" />
        </defs>
        <use href="#letter-a" />
        <use href="#letter-d" />
        <path fillRule="evenodd" d="M398 476 H429
          C451 476 462 493 456 515 Q447 546 411 546 H382
          Q375 545 382 540 Q385 540 386 536 L399.5 485
          Q400 483 396 482 Q391 479 398 476Z M409 534
          Q407 540 414 540 C425 540 432 521 434.5 503
          Q438 480 427 482 Q422 482 420 490Z" />
        <use href="#letter-a" x="199" />
        <use href="#letter-d" x="199" />
        <path d="M581 514 C585 496 607 493 612 505
          C616 517 620 514 622 506 C626 492 640 498 635 510
          C632 517 626 511 604 527 Q624 533 627 525
          C633 518 632 537 621 544 Q604 554 599 534
          Q596 529 593 538 C588 554 572 547 578 536
          C581 530 592 530 610 518 Q585 508 591 517
          C596 527 575 530 581 514Z" />
        <text x="252" y="594" textLength="274" lengthAdjust="spacing"
              fontFamily="var(--td-font)" fontSize="22" fontWeight="700"
              letterSpacing="7" fill="var(--td-rust)">SQUAMISH, B.C.</text>
      </svg>
  )
}
