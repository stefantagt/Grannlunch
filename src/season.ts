/** Säsongsinställningar. Ändra värdena här, inte i komponenterna. */
export const season = {
  /** Börjar med mycket snö, går via lite snö till höststigen och tillbaka. */
  winterBackground: true,
  /** Liten tomteluva på logotypen. */
  santaHat: true,
  /**
   * Flytt nedåt i pixlar. 0 är det höga läget.
   * Högre tal sänker luvan. 6 är en liten sänkning.
   */
  santaHatDown: 6,
  /** Text i bannern som länkar till nästa lunch. */
  bannerText: "Nästa Grannlunch – fredag 4 december!",
} as const;
