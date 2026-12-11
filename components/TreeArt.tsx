import styles from "@/components/Tree.module.css";

export function TreeArt() {
  return (
    <svg aria-hidden="true" className={styles.treeArt} preserveAspectRatio="none" viewBox="0 0 1280 960">
      <path className={styles.treeTrunkShape} d="M610 250 C592 430 606 650 546 920 L734 920 C670 650 688 430 670 250 Z" />
      <g className={styles.treeRoots}>
        <path d="M640 760 C540 810 480 870 370 914" />
        <path d="M640 800 C730 840 810 875 920 920" />
        <path d="M628 850 C570 870 540 900 510 936" />
        <path d="M652 850 C700 878 735 908 760 938" />
      </g>
      <g className={styles.treeBarkLines}>
        <path d="M620 330 C646 385 611 440 637 500 S624 610 650 680 S630 780 649 850" />
        <path d="M660 300 C642 360 672 420 649 480 S671 580 647 640 S670 740 649 820" />
        <path d="M600 410 Q634 430 667 402" />
      </g>
      <g className={styles.treeCanopy}>
        <path d="M640 42 C560 18 492 54 470 115 C393 77 323 124 332 194 C250 189 214 255 250 315 C197 367 238 434 298 448 C314 516 390 536 438 497 C486 556 560 527 578 474 C625 502 662 500 702 474 C726 530 804 548 847 492 C913 529 987 490 982 427 C1052 420 1080 345 1030 300 C1073 232 1022 172 958 180 C968 111 898 69 835 104 C810 42 728 23 676 64 Z" />
        <circle cx="450" cy="210" r="78" />
        <circle cx="580" cy="140" r="86" />
        <circle cx="725" cy="148" r="96" />
        <circle cx="860" cy="220" r="84" />
        <circle cx="390" cy="350" r="76" />
        <circle cx="540" cy="345" r="98" />
        <circle cx="730" cy="345" r="104" />
        <circle cx="890" cy="350" r="82" />
      </g>
    </svg>
  );
}
