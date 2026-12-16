/* ==========================================================================
   AIESEC in Bangladesh: Local Committees (LCs)
   --------------------------------------------------------------------------
   ONE place for the LCs. The homepage map, the About page and the Local
   Committees page all read from this file.

   To fill in later for each LC (leave "" until you have it):
     photo:  team photo, e.g. "assets/images/lcs/dhaka-north.jpg"
     logo:   LC logo (square works best). Empty = initials badge
     address, email, facebook, instagram
   about:    the text shown in the LC pop-up.
   expa:     the LC's EXPA ID (0 = not known yet).
   Map positions (x, y) and the shaded LC areas are drawn from each
   campus's approximate location; you don't need to touch them.
   ========================================================================== */
window.AIESEC_LC_MAP = {"w": 400, "h": 680, "outline": "M100.0 7.3C114.8 -8.9 148.2 7.3 166.7 24.3C185.2 41.3 194.4 78.9 211.1 109.3C227.8 139.7 247.1 178.2 266.7 206.5C286.3 234.8 313.3 251.1 328.9 279.4C344.4 307.7 356.3 344.1 360.0 376.5C363.7 408.9 358.5 443.3 351.1 473.7C343.7 504.1 326.7 531.2 315.6 558.7C304.5 586.2 300.0 619.9 284.4 638.9C268.8 657.9 245.5 668.0 222.2 672.9C198.9 677.8 168.5 675.0 144.4 668.1C120.3 661.2 95.2 649.8 77.8 631.6C60.4 613.4 48.1 587.0 40.0 558.7C31.9 530.4 29.3 496.0 28.9 461.6C28.5 427.2 31.5 388.8 37.8 352.3C44.1 315.9 60.0 281.4 66.7 242.9C73.4 204.4 72.2 160.8 77.8 121.5C83.3 82.2 85.2 23.5 100.0 7.3Z", "rivers": ["M71.1 0.0C68.5 22.3 60.8 91.1 55.6 133.6C50.4 176.1 45.6 214.6 40.0 255.1C34.4 295.6 25.2 336.0 22.2 376.5C19.2 417.0 17.4 461.6 22.2 498.0C27.0 534.5 36.3 568.9 51.1 595.2C65.9 621.5 101.1 645.8 111.1 655.9", "M111.1 655.9C122.2 659.1 155.6 674.6 177.8 675.4C200.0 676.2 224.0 668.1 244.4 660.8C264.8 653.5 285.2 646.6 300.0 631.6C314.8 616.6 327.8 581.0 333.3 570.9", "M333.3 570.9C339.6 550.6 367.4 493.9 371.1 449.4C374.8 404.9 364.9 348.2 355.6 303.7C346.4 259.2 330.4 222.7 315.6 182.2C300.8 141.7 274.9 81.0 266.7 60.7"], "places": [{"t": "Gazipur", "x": 166.7, "y": 41.3}, {"t": "Uttara", "x": 188.9, "y": 242.9}, {"t": "Mirpur", "x": 62.2, "y": 388.7}, {"t": "Bashundhara", "x": 266.7, "y": 362.0}, {"t": "Dhanmondi", "x": 128.9, "y": 551.5}, {"t": "Old Dhaka", "x": 177.8, "y": 638.9}]};

window.AIESEC_LCS = [
  {
    id: "dn", name: "AIESEC in Dhaka North", short: "Dhaka North", code: "DN", expa: 2488, color: "#037EF3",
    about: "Anchored at North South University in Bashundhara, AIESEC in Dhaka North brings together students from NSU, IUB, UIU and nearby campuses to lead projects at home and go abroad on exchange.",
    photo: "", logo: "", address: "Dhaka, Bangladesh", email: "aiesec.bangladesh@aiesec.net", facebook: "", instagram: "",
    groups: [
      { anchor: "NSU", unis: [
        { name: "North South University (NSU)", x: 234.4, y: 388.4, anchor: true },
        { name: "Independent University, Bangladesh (IUB)", x: 242.2, y: 386.7 },
        { name: "United International University (UIU)", x: 288.2, y: 430.7 }
      ] },
      { anchor: "", unis: [
        { name: "Presidency University", x: 223.3, y: 381.4 },
        { name: "Dhaka International University", x: 258.9, y: 404.5 },
        { name: "Canadian University of Bangladesh", x: 228.9, y: 434.8 }
      ] }
    ],
    area: "M199.3 381.4C198.7 371.0 199.9 375.0 201.1 372.2C202.3 369.4 204.1 366.6 206.3 364.4C208.5 362.2 211.3 360.4 214.1 359.2C216.9 358.0 220.2 357.4 223.3 357.4C226.4 357.4 227.8 358.0 232.5 359.2C237.2 360.4 247.0 362.8 251.4 364.5C255.8 366.2 250.2 361.5 259.2 369.7C268.2 377.9 296.7 405.1 305.2 413.7C313.7 422.3 309.2 418.7 310.4 421.5C311.6 424.3 312.2 427.6 312.2 430.7C312.2 433.8 311.6 437.1 310.4 439.9C309.2 442.7 307.4 445.5 305.2 447.7C303.0 449.9 300.2 451.7 297.4 452.9C294.6 454.1 299.6 453.7 288.2 454.7C276.8 455.7 240.3 458.4 228.9 458.8C217.5 459.2 222.5 458.2 219.7 457.0C216.9 455.8 214.1 454.0 211.9 451.8C209.7 449.6 207.9 446.8 206.7 444.0C205.5 441.2 206.1 445.2 204.9 434.8C203.7 424.4 199.9 391.8 199.3 381.4Z"
  },
  {
    id: "ds", name: "AIESEC in Dhaka South", short: "Dhaka South", code: "DS", expa: 2487, color: "#F85A40",
    about: "Anchored at the University of Dhaka, AIESEC in Dhaka South connects students from DU, BUET, ULAB, UAP and campuses across central and Old Dhaka.",
    photo: "", logo: "", address: "Dhaka, Bangladesh", email: "aiesec.bangladesh@aiesec.net", facebook: "", instagram: "",
    groups: [
      { anchor: "DU", unis: [
        { name: "University of Dhaka (DU)", x: 162.0, y: 585.5, anchor: true },
        { name: "Bangladesh University of Engineering and Technology (BUET)", x: 161.1, y: 603.7 },
        { name: "University of Liberal Arts Bangladesh (ULAB)", x: 111.1, y: 553.9 },
        { name: "University of Asia Pacific (UAP)", x: 153.3, y: 534.5 },
        { name: "Jagannath University", x: 202.2, y: 646.2 },
        { name: "Sonargaon University", x: 148.9, y: 524.7 },
        { name: "State University of Bangladesh", x: 97.8, y: 524.7 },
        { name: "Bangladesh University", x: 91.1, y: 517.4 },
        { name: "Stamford University Bangladesh", x: 215.6, y: 583.0 },
        { name: "Ahsanullah University of Science and Technology (AUST)", x: 193.3, y: 512.6 }
      ] }
    ],
    area: "M67.1 517.4C67.1 514.3 67.7 511.0 68.9 508.2C70.1 505.4 71.9 502.6 74.1 500.4C76.3 498.2 79.1 496.4 81.9 495.2C84.7 494.0 72.5 494.5 91.1 493.4C109.7 492.3 174.7 489.1 193.3 488.6C211.9 488.1 199.7 489.2 202.5 490.4C205.3 491.6 208.1 493.4 210.3 495.6C212.5 497.8 210.9 490.4 215.5 503.4C220.1 516.4 233.8 560.5 237.8 573.8C241.8 587.1 239.6 579.9 239.6 583.0C239.6 586.1 240.3 580.1 237.8 592.2C235.3 604.3 227.5 643.6 224.4 655.4C221.3 667.2 221.4 661.0 219.2 663.2C217.0 665.4 214.2 667.2 211.4 668.4C208.6 669.6 205.3 670.2 202.2 670.2C199.1 670.2 195.8 669.6 193.0 668.4C190.2 667.2 201.7 679.5 185.2 663.2C168.7 647.0 110.1 587.6 94.1 570.9C78.0 554.2 93.1 570.5 88.9 563.1C84.7 555.7 72.5 534.2 68.9 526.6C65.3 519.0 67.1 520.5 67.1 517.4Z"
  },
  {
    id: "dne", name: "AIESEC in Dhaka North East", short: "Dhaka North East", code: "DNE", expa: 6736, color: "#30C39E",
    about: "Anchored at AIUB, AIESEC in Dhaka North East works with students from AIUB, BRAC University, East West University and other campuses across north-east Dhaka.",
    photo: "", logo: "", address: "Dhaka, Bangladesh", email: "aiesec.bangladesh@aiesec.net", facebook: "", instagram: "",
    groups: [
      { anchor: "AIUB", unis: [
        { name: "American International University-Bangladesh (AIUB)", x: 238.9, y: 371.2, anchor: true },
        { name: "Northern University Bangladesh (NUB)", x: 220.0, y: 289.1 },
        { name: "BRAC University", x: 232.2, y: 490.7 },
        { name: "University of Information Technology and Sciences (UITS)", x: 308.9, y: 433.6 },
        { name: "East West University (EWU)", x: 235.6, y: 500.4 },
        { name: "Southeast University", x: 188.9, y: 500.4 }
      ] }
    ],
    area: "M164.9 500.4C169.8 463.6 190.5 325.9 196.0 289.1C201.5 252.4 196.6 282.7 197.8 279.9C199.0 277.1 200.8 274.3 203.0 272.1C205.2 269.9 208.0 268.1 210.8 266.9C213.6 265.7 216.9 265.1 220.0 265.1C223.1 265.1 226.4 265.7 229.2 266.9C232.0 268.1 234.8 269.9 237.0 272.1C239.2 274.3 226.5 254.5 242.2 279.9C257.9 305.3 316.0 398.8 331.1 424.4C346.2 450.0 332.9 430.5 332.9 433.6C332.9 436.7 332.3 440.0 331.1 442.8C329.9 445.6 339.0 438.2 325.9 450.6C312.8 463.0 266.1 505.4 252.6 517.4C239.1 529.4 247.6 521.4 244.8 522.6C242.0 523.8 244.9 524.1 235.6 524.4C226.3 524.7 198.2 524.7 188.9 524.4C179.6 524.1 182.5 523.8 179.7 522.6C176.9 521.4 174.1 519.6 171.9 517.4C169.7 515.2 167.9 512.4 166.7 509.6C165.5 506.8 160.0 537.1 164.9 500.4Z"
  },
  {
    id: "dnw", name: "AIESEC in Dhaka Northwestern", short: "Dhaka Northwestern", code: "DNW", expa: 0, color: "#F48924",
    about: "With anchor teams at IUT and BUP, AIESEC in Dhaka Northwestern covers campuses from Gazipur and Uttara down to Mirpur.",
    photo: "", logo: "", address: "Dhaka, Bangladesh", email: "aiesec.bangladesh@aiesec.net", facebook: "", instagram: "",
    groups: [
      { anchor: "IUT", unis: [
        { name: "Islamic University of Technology (IUT)", x: 131.1, y: 65.6, anchor: true },
        { name: "Uttara University", x: 173.3, y: 247.8 },
        { name: "IUBAT", x: 160.0, y: 211.4 },
        { name: "BGMEA University of Fashion and Technology (BUFT)", x: 148.9, y: 233.2 },
        { name: "Shanto-Mariam University of Creative Technology", x: 166.7, y: 257.5 }
      ] },
      { anchor: "BUP", unis: [
        { name: "Bangladesh University of Professionals (BUP)", x: 84.4, y: 332.8, anchor: true },
        { name: "Military Institute of Science and Technology (MIST)", x: 78.9, y: 338.9 },
        { name: "Prime University", x: 77.8, y: 427.6 },
        { name: "Bangladesh University of Business and Technology (BUBT)", x: 82.2, y: 396.0 },
        { name: "European University of Bangladesh", x: 73.3, y: 402.1 }
      ] }
    ],
    area: "M49.3 402.1C49.5 387.3 45.3 395.0 54.9 338.9C64.5 282.8 98.1 112.7 107.1 65.6C116.1 18.5 107.7 59.2 108.9 56.4C110.1 53.6 111.9 50.8 114.1 48.6C116.3 46.4 119.1 44.6 121.9 43.4C124.7 42.2 128.0 41.6 131.1 41.6C134.2 41.6 137.5 42.2 140.3 43.4C143.1 44.6 145.9 46.4 148.1 48.6C150.3 50.8 145.4 24.7 153.3 56.4C161.2 88.1 188.2 206.7 195.5 238.6C202.8 270.5 197.3 244.7 197.3 247.8C197.3 250.9 211.7 225.5 195.5 257.0C179.3 288.5 116.8 405.5 100.0 436.8C83.2 468.1 97.0 442.4 94.8 444.6C92.6 446.8 89.8 448.6 87.0 449.8C84.2 451.0 80.9 451.6 77.8 451.6C74.7 451.6 71.4 451.0 68.6 449.8C65.8 448.6 63.0 446.8 60.8 444.6C58.6 442.4 56.8 439.6 55.6 436.8C54.4 434.0 54.8 433.4 53.8 427.6C52.8 421.8 49.1 416.9 49.3 402.1Z"
  }
];
