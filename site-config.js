/*
  Your Love is King - a Tribute to Sade — site settings
  ------------------------------------------------------
  This is the one file to edit for everyday updates.
  Leave a value as "" (empty) and that item simply doesn't show.
*/
window.YLIK = {

  /* VIDEOS — paste the YouTube video ID (the part after "v=" or after "youtu.be/").
     The first TWO are shown large side by side at the top of "Watch"; the rest go in the row below.
     The first one is also what the hero's "Watch with sound" button plays.
     Each card uses the video's YouTube thumbnail (set a custom one in YouTube Studio and the site follows),
     or add  poster: "img/your-image.webp"  to use your own picture. */
  videos: [
    { id: "IBlLUmHD4Iw", title: "Live Highlights", subtitle: "Booking reel · Nostalgia Fishtown" },
    { id: "Jb3jX0TqfIE", title: "Your Love Is King", subtitle: "Live film · Nostalgia Fishtown" },
    { id: "N6HYRCzAu_0", title: "Smooth Operator", subtitle: "Full song · Live" },
    { id: "Dc0JrwyTrYM", title: "Is It a Crime", subtitle: "Full song · Live" },
    { id: "TeimTq9ZPSs", title: "The Sweetest Taboo", subtitle: "Full song · Live" },
    { id: "sR2dgBimpDA", title: "Live Highlights Vol. 2", subtitle: "Booking reel · Nostalgia Fishtown" }
  ],

  /* UPCOMING SHOWS — newest last is fine; the site sorts by date and hides past dates.
     Example: { date: "2027-02-13", venue: "Venue name", city: "Philadelphia, PA", tickets: "https://..." }
     Optional button: "Reserve a table" changes the button text (default "Tickets"). */
  shows: [
    { date: "2027-02-25", venue: "Ristorante LUCCA & Piano Lounge", city: "Bordentown, NJ", time: "7:00 PM · Dinner & show", tickets: "https://www.opentable.com/r/ristorante-lucca-and-piano-lounge-bordentown", button: "Reserve a table" },
    { date: "2027-03-24", venue: "118 North", city: "Wayne, PA", time: "Doors 5:30 PM · Show 7:30 PM · 21+", tickets: "TICKET_LINK_FROM_RISING_SUN" }
  ],

  /* PRESS KIT — link each file once it's uploaded (put PDFs in the /press folder).
     Empty = the card shows "Request" and opens an email instead.
     Stage plot and rider stay empty on purpose: they are sent by email on request only. */
  presskit: {
    onesheet: "press/YLIK-One-Sheet.pdf",
    stageplot: "",
    rider: "",
    photos: "press/YLIK-Press-Photos.zip"
  },

  /* BOOKING FORM — free Web3Forms access key (web3forms.com: enter the band email, the key is emailed to you).
     Empty = the form opens the visitor's email app with everything filled in. */
  web3formsKey: "",

  /* Or a Formspree form address, like "https://formspree.io/f/abcdwxyz" (same service as the LakeHouse site). Used first if both are set. */
  formspree: "https://formspree.io/f/xpprjwey",

  email: "YourLoveisKingSade@gmail.com",

  social: {
    facebook: "https://www.facebook.com/share/187R35kGRA/",
    instagram: "https://www.instagram.com/yourloveiskingsade/",
    tiktok: "https://www.tiktok.com/@yourloveiskingsade",
    youtube: "https://www.youtube.com/@YourLoveisKing-ATributetoSade",
    bandsintown: "https://www.bandsintown.com/a/15659969"
  }
};
