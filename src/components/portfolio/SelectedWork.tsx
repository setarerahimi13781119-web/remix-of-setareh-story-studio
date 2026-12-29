import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Coffee, Flower2, Gem, Play, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { nikmehrWork, projects, work } from "@/data/portfolio";
import JewelContinuousGallery from "./JewelContinuousGallery";
const touchUpsCover =
  "https://www.dropbox.com/scl/fi/520jlx8lb3onl7is5qyag/Duck-ai-image-2026-11-20-11-49.jpeg?rlkey=8xu096c7hfkhfzucp5upclhrq&raw=1";

const junoonPoster = { url: "/assets/portfolio/junoon_case_file_poster.jpg" };
const junoonGhostship = { url: "/assets/portfolio/junoon_case_ghostship.jpg" };
const junoonMcnally = { url: "/assets/portfolio/junoon_case_mcnally.jpg" };
const junoonRogers = { url: "/assets/portfolio/junoon_case_rogers.jpg" };
const junoonUnterweger = { url: "/assets/portfolio/junoon_case_unterweger.jpg" };
const kms1 = { url: "/assets/portfolio/khaneh_mod_setareh_slide_01.png" };
const kms2 = { url: "/assets/portfolio/khaneh_mod_setareh_slide_02.png" };
const kms3 = { url: "/assets/portfolio/khaneh_mod_setareh_slide_03.png" };
const kms4 = { url: "/assets/portfolio/khaneh_mod_setareh_slide_04.png" };
const kms5 = { url: "/assets/portfolio/khaneh_mod_setareh_slide_05.png" };

// Lovable stores uploaded artwork behind its asset endpoint. On Vercel these
// relative URLs would incorrectly resolve against the portfolio domain, so
// keep the source host explicit while leaving the Lovable project untouched.
const assetUrl = (path: string) => path;
const turquoiseCover =
  "https://www.dropbox.com/scl/fi/xu02n0326lzvadfh33fp6/final_carousel_slide_2_profile.jpg?rlkey=4pt5kfu7ajf95ni41a1une5i8&raw=1";
const turquoiseDetail =
  "https://www.dropbox.com/scl/fi/ysxlzqdqlbk000m10b36c/21c32000c543e8a70848b02e0dda227d65e0c2ee6d02316fd106f7308ff2c10f.png?rlkey=hgnv2et8heg9fassv18w175qt&raw=1";
const turquoiseVideo =
  "https://www.dropbox.com/scl/fi/83wizcnapp7geg9n0t5j1/lv_0_20260924152412.mp4?rlkey=nfirr8y5k3tov77hodlhsbw2m&raw=1";
const turkishCoffeeCover =
  "https://www.dropbox.com/scl/fi/kvfuw5kdovtngybol6ia0/lv_0_20260919130442.jpg?rlkey=h11cbdjbe82q6ztuygi7zq91g&raw=1";
const setareFashionFilmVideo =
  "https://www.dropbox.com/scl/fi/ekhldz7uwyjlww1o6s5eq/VID_20261118_085945_038_bsl.mp4?rlkey=51mztc574pp8rb9faplrqyxq9&raw=1";
const khanehShalvarImages = [
  {
    src: "https://www.dropbox.com/scl/fi/tj2gt8xclv481hdxyyini/grok_1794593164081.jpg?rlkey=tmq9k2vxeu1rxjlb0v5z0iu0i&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 01",
  },
  {
    src: "https://www.dropbox.com/scl/fi/sxdoctzwlc3rco09v2skp/IMG_20261113_211756_521.jpg?rlkey=fswq0c1qhe6yly5cc01uzz7g8&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 02",
  },
  {
    src: "https://www.dropbox.com/scl/fi/fco3cuj6iehy23rt8k8go/IMG_20261113_211816_095.jpg?rlkey=qyjaayzcmam273jhzav06u2dy&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 03",
  },
  {
    src: "https://www.dropbox.com/scl/fi/n4p2k6ic613vc2fk6tv5n/IMG_20261113_211915_319.jpg?rlkey=rzeg27hvku6wmijat6mem9vd4&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 04",
  },
  {
    src: "https://www.dropbox.com/scl/fi/fiox9e6ibonzy1r88ry4p/IMG_20261113_211925_973.jpg?rlkey=7harvn76dtwvtk9nf0uxbw1nh&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 05",
  },
  {
    src: "https://www.dropbox.com/scl/fi/vxb6xr81fejax5ga9qi95/IMG_20261113_211937_951.jpg?rlkey=ur02358bez5qia0jmfi7dx2r8&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 06",
  },
  {
    src: "https://www.dropbox.com/scl/fi/pfyvapnem382ce2tm2q34/IMG_20261113_211945_305.jpg?rlkey=66ozr21hu7uilf5tqsxgwkcc9&raw=1",
    alt: "Khaneh Shalvar autumn campaign visual 07",
  },
];

const jewelEditCover =
  "https://uc45bcb19d42eb47d7f1dad9bdfd.previews.dropboxusercontent.com/p/thumb/ADTvoZVwG5JvBaSuiDxZUYI8ODKKUeHru3Wco633pyhdqwQ4o974b_P4KZrMSeUOWNUgsiVRkh2OLOExWCDXVwIZ5FSiLNS8U9D_4PDW0yz4mRVX1ukc2k6rRsOTjpxKXrw_4sEDDVZsWPlQEe2j3nR51TMT2aPMzZJd-1P-Fw-R3PbWwQNB0pklSvLcvzrDMiQB9VjQ_IGX75cb9qynuj8umJvAG4wCoYUG4W7dE9YVNliXi7Q6LXezWh1RiSO3Yprx9MiQkg_bMCbtnFCZPJc1wApzHZE7OSa5WbAo45Fgxw/p.jpeg";

const gallerySlides = [
  { src: jewelEditCover, alt: "THE JEWEL EDIT — editorial slide 01 of 12", chapter: "Rose" },
  {
    src: "https://uc66dca4689a41032b2182ad5bad.previews.dropboxusercontent.com/p/thumb/ADQwy28kRGb8HFU9bSpTJiMI7OPAvEIA-BNrnxEcmIDnHB4snpINSrJc9fExrGmlZ7ik3wunRl2Sasjsk3ddg5niDOD52rYpU4RcWF-Ndkaf25yaETlNjIynSl43U6kFYiQMqChSyi7_GdgD-NBa4eUXZ4Wi2F9e8SpwlxE5QTNZSF3kYW2kuROBqvqamMt0hWMzit4MJMg9nNZ5JGmUPQAACQvnFAj5-8XlOFF8DvGiYQtsG2naQMgUOE2znYJNvdUCL9vah8-ogJvXbTvS9Wur8Z50zgHip0hNpCVt89xO1Q/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 02 of 12",
    chapter: "Rose",
  },
  {
    src: "https://uc964bd2fff3cf9f6ff2041aafec.previews.dropboxusercontent.com/p/thumb/ADRXR8feiGLW6XY44UF4owZUryFpp3qb7dk34cLV1gaLw3nkrByjXWghp-zP-EJzSzwIVOzR-goiGfHW5PV7AzChkTGi6Aoyde1gBW0T5xOWRSKBz6unSGiMn_CUoBbWmc4zkkyuHt8qPLGVuHXo8h-jZR8HciYxxnNOTM23Ouv6oXIzLk3FVZw-vyfJyQGCRkkM5zQoXiZkSAXKZSfF_nYWuI4D_dcNItXqBuxmHjNKlTJCZtvJm4qlBLAi5B_F7iKan87nm_OFq-xkkB6IbFe4pHNluWKAnVq2ruTzrV2-iQ/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 03 of 12",
    chapter: "Rose",
  },
  {
    src: "https://ucc7acb05ced1039e765b816d5c3.previews.dropboxusercontent.com/p/thumb/ADRUL8svwUF_1GiDHb4g88P3hC5SIDlMXLX8E3ciqbKqkN9oUxd2kIKsvxpzXKCfbrqD4x_bjQf257ZOtqbig_hXJQlksqqsd4eVndM2hTFrDgRXiCgWmTj7xwVwdR1qSF-lkPyARciHt5XQxRnJ5Cti2069RWpcEKlm2M6T_1RMbI2pRUhg_Q0nLyNJ5dK98ek2V-01SMwH6tl24C16nieOP-TqQ_7HhnsgkUmzdU9icGbJ0HtTFuv82kyQm2WFR5UTfy1SM4cKNe7C9LgWhETBiBIUMbM2_lbrBKJPxHP4LQ/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 04 of 12",
    chapter: "Sapphire",
  },
  {
    src: "https://uccac8551c818940da5ebcccc02f.previews.dropboxusercontent.com/p/thumb/ADTH04ZH-uTP2ZjXFNPNK5vYAYwZMaBWvxgMNjZDujI60DrZUjnxYHEGYXJiTCWURu8adxmoqMxGa7M1L-LAysOA26JcV5tGH3mQQGjyFy4hQRlF14vMtC3x-n-dpSzTzyHOu8qD6v_nYqqxQlkVztv5K5nX8Tv_KGNdHTQMiax_eVyYwjHk-nACw2sxEN5yQ3bS-Z0A5rlv6JxJHevwWHd8vo89wW9hrKnaSYSFFcK7CBGwIUXUPqqdI9vgB64eA98EN5-Iv6e5cIl_tqhJtleB2a01HNxeSbGFBvpJoox3eg/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 05 of 12",
    chapter: "Sapphire",
  },
  {
    src: "https://uc3f84f4469355bacc65ec9cd417.previews.dropboxusercontent.com/p/thumb/ADRqcrwneHsU_skXPBMgPoQ4nktWzHTxOotHvnqbYTm70ywgHSQlE0duhafKDVBAY0UZx2D7Bsg4HzPsnUfQUm090-dfo6LHmJWwmy7sWbkA14CIEprRDynbTue1giiZGdja0zPEATZhfDZsmFr55C0Cl1aT-0f22udwXPbeqtIjyJ8W8aFO5fWh7s3n9HAo_cTT0nVnlUiR6hmU78eNKEmocjt2m855bcbycmz_RHyJ473zFeGnZY6dNcN22K9ffxbPW_qApH5U7QwBiUFKl6ejws-111NwcmwUaPyGo0kyaA/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 06 of 12",
    chapter: "Sapphire",
  },
  {
    src: "https://uc458f771b6b4bf96057cf891183.previews.dropboxusercontent.com/p/thumb/ADSv9DPFRRPs60NMIaygDDwi3kOI8ziUzjPGPXpkQYJnzQsvEOCcYGGlV45E3RJbBOmVfJaeeqIxQBEGqWW9oy5gNhhQCfgfvc2S5n0mWIxMuxLtwRr90ZOMcwoSN0vIJSe8KjfNUS3ZGY667CwAUGq6-ozUi3-1ksZvpxvr7TYdOXQpUJL72jDMqSb25KcdzT5z6ATHwNnAV-I1plCvcDfpL055gN9UDbtEtnWU0bXLrBzxY_UY5pBlkMcZKsObV-pQmRosamQC4WiHyN9DuLr41h_-u7x2YvaTHS369nzt2A/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 07 of 12",
    chapter: "Gold",
  },
  {
    src: "https://uc8d24ea77c7bc92e677cbace031.previews.dropboxusercontent.com/p/thumb/ADSZ8CFeQlppmrDt6Zr7FLIE6AgvFOoapeAtP9_ENzklpclH9meXbuvzwHnZu_Pz9iLEENIWSFm4u_ESDSmtBLGgWOox0pWO-i2vqEup9ex5cW26hvfRXBKKWDWrGyLoTpo6nzrkJ723sfokf8Y1wCqJslNz1W7Zo1kVwrOnpYWp4PPngqVMQ6icuIOd-_ElwebPUrD2pqbp6p9t69BJtKpWbH2JHV8ye9asL4Pfs9fXnZNeJM-voms2MadU4kD4_wRg30kaxPstpZYKCapUTHGc6XYzP9hPSfOsgttqkTQQ7g/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 08 of 12",
    chapter: "Gold",
  },
  {
    src: "https://uc856cbb9d30e5fb5ec296e40210.previews.dropboxusercontent.com/p/thumb/ADTMZTZrQNw-hlYvFG2lgLDTZQ7lewsWB03p1WSeCdZREZDr9pDCv6Z8kjuLe1oYAo-CzKbU9zhuH6OmyU-b5Svfng6qybLfprrcxBE2JnElZQoXsBufsb4QISe1YUD2VKRMAgSnrzyOSLQJy9lFe1UokVhzUEzzRNVfSEjpcNzCi3tMFpBepWu7Evi15O5CvwU9PyOJxo6ODCQkwfvMD1fo3uCqePd8odOjoy_ino0w2BHgBtosbkVVgFUeGutJHip0wvla_VOzW96NFXSWdL1XB8fztvWW6vRPJabqDklihw/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 09 of 12",
    chapter: "Gold",
  },
  {
    src: "https://uc10fea3df6da77ae5f631919b60.previews.dropboxusercontent.com/p/thumb/ADTkI8jr4aiityB8ap2LJLNPts0yMeDYPzzllWYjh3-OetM8dbeR20cbuz-aJNwiIB7OXM7r-cznjux8LctF8ScGij0caRDW698s_15_hVayb9bHUhe05epohnbTJus3YVDAsIMjsjTM3nhwIDV__uSyv7ukTbUq__VWdL6zeDS6zguOL-t2WqSSkOjUyBgd51RylzaSHyOkpMjxEXwPptcdKapVRskYTfvjwvesfucx0fmdZbdg9l0cJ38j6zLiIX0ICwCSLE1sJEl04x_MJp4a_toCGgELW0qlK0RXN0jh_Q/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 10 of 12",
    chapter: "Emerald",
  },
  {
    src: "https://uc59983602e959420a5a9886371c.previews.dropboxusercontent.com/p/thumb/ADQUUKTfSmETUc0zcMmDToxwV-UbAe9i1c9Zg2GmSInD8aXav0P35iR4X_3O0d0xdcf0Bk7gBcyYC-LmXlmbK3y_CaH1-CAcvpgHvzWZul97vdPqJWBMZqafJ-vTnIdlumIkGKgme0Jupi1zTHlAH7srE6IQ_od0GSYnvIH_kSeI-oNWIstMgNLZZoSCBI-V91UTYaqhDL48q1uo6jtzeliWcuNLacHP3iD2VILPSv1eu3_LYaEZCH0xgSPqOEW9D8_E--R4JjbcMGVJ_Hv6gKDisKGkpdCsuqSqCrdVLD5FUg/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 11 of 12",
    chapter: "Emerald",
  },
  {
    src: "https://ucc04bab4015f177633c4265b879.previews.dropboxusercontent.com/p/thumb/ADTkwuWY87tor4ciqqWOKyMp0hakISR5Y0_moPA94hUaqquzMsn-no5lu1orZHQKirCQJzJ_2x8bneTySWfHThXHQQQIWuCUHrwmS67D5BNLzuU3vrTrnGYLZQ1lh5Txd-_0Z0XOhEnWIZh1eKD6bAglbuoK-YjFOfTa84h8lH_rB6A5h5pRbC0UtUg5gk6eY_ivruZAT9RH5Sllg7gnvXVjTD0pZEvYr2l3A16T065VfitVbIN-inV5oGXRZis_N9gEKtvwyE9up2Hn-eSBXJ1VfW8-_x_oxojkheuiFqM2VQ/p.jpeg",
    alt: "THE JEWEL EDIT — editorial slide 12 of 12",
    chapter: "Emerald",
  },
];
function TurquoiseJewelryGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <img
          src={turquoiseCover}
          alt="AI-generated model image wearing the turquoise jewelry set"
          loading="lazy"
          className="w-full bg-card object-contain"
        />
        <img
          src={turquoiseDetail}
          alt="Close-up AI-generated product visual showing details of the turquoise necklace"
          loading="lazy"
          className="w-full bg-card object-contain"
        />
      </div>
      <video
        controls
        playsInline
        preload="metadata"
        poster={turquoiseCover}
        className="mt-4 max-h-[560px] w-full bg-card"
      >
        <source src={turquoiseVideo} type="video/mp4" />
        Your browser does not support the video element.
      </video>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        AI-generated concept imagery · Model view, product detail and video · Self-initiated project
      </figcaption>
    </figure>
  );
}

const parlaImages = [
  {
    src: "https://www.dropbox.com/scl/fi/jlj6owxsvn0le1puqndib/1795118785331.jpg?rlkey=y5puwnpdrdxmt37phpwi2s3fq&raw=1",
    alt: "Parla perfume campaign visual 01",
  },
  {
    src: "https://www.dropbox.com/scl/fi/f7rcx71g1todnsrdh6r8u/1795119614842.jpg?rlkey=724y9niwmsqi3huweg7wcw6s6&raw=1",
    alt: "Parla perfume campaign visual 02",
  },
  {
    src: "https://www.dropbox.com/scl/fi/waehv17by09ssp822zmbr/Duck-ai-image-2026-11-20-02-42.jpeg?rlkey=tikghyh0cre497rk0zs5mwk2q&raw=1",
    alt: "Parla perfume campaign visual 03",
  },
  {
    src: "https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1",
    alt: "Parla perfume campaign visual 04",
  },
  {
    src: "https://www.dropbox.com/scl/fi/pdp00vfryp32gsjrol2l0/1788513442182.png?rlkey=ycbc16fqcjxeey9jpri2am7fm&raw=1",
    alt: "Parla perfume campaign visual 05",
  },
  {
    src: "https://www.dropbox.com/scl/fi/he7wutc4l0a3fwii308o6/1788513500022.png?rlkey=gda11ps0r9tx7uin90hc8bu3f&raw=1",
    alt: "Parla perfume campaign visual 06",
  },
  {
    src: "https://www.dropbox.com/scl/fi/qo457y1mwnoyhzqi4ffin/1788513613751.png?rlkey=v0wcbr4o24hofev8k4t1nmkpc&raw=1",
    alt: "Parla perfume campaign visual 07",
  },
];

function ParlaGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <video
        controls
        playsInline
        preload="metadata"
        className="mb-5 max-h-[900px] w-full bg-card object-contain"
        aria-label="Parla perfume campaign video"
      >
        <source
          src="https://www.dropbox.com/scl/fi/xry1vz47ptbc5v7zcq4q4/790111340_1795368385767564.mp4?rlkey=6qzr7fr8aqz80xxqjhszszrsg&raw=1"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <ol className="grid gap-4 sm:grid-cols-2">
        {parlaImages.map((image) => (
          <li key={image.src}>
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="max-h-[900px] w-full bg-card object-contain"
            />
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Parla fragrance · Campaign visual explorations
      </figcaption>
    </figure>
  );
}

const sayehArtwork =
  "https://www.dropbox.com/scl/fi/xxgfqf8ji9jqbjazo79kp/file_00000000056081f4a18d01e5b1e0b733.png?rlkey=t8lyhkljeu0gtoiqcrypvm1n9&raw=1";

const sayehSlides = [
  {
    src: "https://www.dropbox.com/scl/fi/338le7nz1wjv5rxc46l61/file_00000000df408210917736c25bb0756f.png?rlkey=mbi1herhn9zd2sv6cqgu62qtn&raw=1",
    alt: "SAYEH character development presentation — slide 1",
  },
  {
    src: "https://www.dropbox.com/scl/fi/1wangkbv8gtuj8vuhl5z3/file_000000002d9c820a8826190870808e4b.png?rlkey=ouylmiopn4iz3eymb5v841sg1&raw=1",
    alt: "SAYEH character development presentation — slide 2",
  },
  {
    src: "https://www.dropbox.com/scl/fi/mijd2vm89oxq6nlwg372a/file_0000000052b481f49fd7a92a581f85e0.png?rlkey=nuwt9kpf2w46hzarc0sh9ctdz&raw=1",
    alt: "SAYEH character development presentation — slide 3",
  },
];

function SayehGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <img
        src={sayehArtwork}
        alt="SAYEH original character design overview"
        loading="lazy"
        className="max-h-[900px] w-full bg-card object-contain"
      />
      <ol className="mt-5 grid gap-4 sm:grid-cols-2">
        {sayehSlides.map((slide, index) => (
          <li key={slide.src} className={index === 0 ? "sm:col-span-2" : ""}>
            <img
              src={slide.src}
              alt={slide.alt}
              loading="lazy"
              className="max-h-[900px] w-full bg-card object-contain"
            />
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Original character designed independently by Setareh Rahimi, from concept through final
        presentation · Character development slides 01–03.
      </figcaption>
    </figure>
  );
}

const astreeCampaignFallback =
  "https://www.dropbox.com/scl/fi/n91s6saoi5hppyawh84n3/astree_earrings_stand_v2.jpg?rlkey=j5qaxbpire3l1hh0rtn6apn0p&raw=1";

const astreeMainVideo =
  "https://www.dropbox.com/scl/fi/vv0w8ra45lqfjb18n64nf/660239905_1798465492386791.mp4?rlkey=wqst36a1k8xykd6pkqtjem2a1&raw=1";
const astreeModelVideo =
  "https://www.dropbox.com/scl/fi/71mgtziwr07h3k819tjer/325406513_1798466623841785.mp4?rlkey=lhtg33xu6dhhqweepnoeg30en&raw=1";
const astreeStills = [
  {
    src: "https://www.dropbox.com/scl/fi/n91s6saoi5hppyawh84n3/astree_earrings_stand_v2.jpg?rlkey=j5qaxbpire3l1hh0rtn6apn0p&raw=1",
    alt: "ASTRÉE campaign — earrings displayed on a sculptural stand",
    label: "The Earring Study",
  },
  {
    src: "https://www.dropbox.com/scl/fi/4t8hwtjy5nwjkr2h866pk/lv_0_20261227235515.jpg?rlkey=9h2x892ndqwwymwo8wbkgj8dc&raw=1",
    alt: "ASTRÉE campaign — necklace spotlight visual",
    label: "The Necklace",
  },
  {
    src: "https://www.dropbox.com/scl/fi/l3m22wx7kvv3w14mjexfn/hf_20261227_201055_2dcf4ed6ac0467f3306c9c786ce6299590cca7b90bdd97b2ba64d8ceb77db2a0_e04c605b-edfb-49d6-bd4c-a5049faf56bf.png?rlkey=gk89nrv9o8es7noixondacn1i&raw=1",
    alt: "ASTRÉE campaign — emerald-toned fashion campaign visual",
    label: "The Emerald Frame",
  },
  {
    src: "https://www.dropbox.com/scl/fi/4t8hwtjy5nwjkr2h866pk/lv_0_20261227235515.jpg?rlkey=9h2x892ndqwwymwo8wbkgj8dc&raw=1",
    alt: "ASTRÉE campaign — fashion and jewelry visual",
    label: "The Campaign Portrait",
  },
  {
    src: "https://www.dropbox.com/scl/fi/8ujmsz48henrbpm6b8b1x/astree_ring_box_v2.jpg?rlkey=n0ocl865jhl4iartkd76vxvhb&raw=1",
    alt: "ASTRÉE campaign — ring presentation in a jewelry box",
    label: "The Ring",
  },
];

function AstreeCampaignGallery() {
  return (
    <figure className="relative isolate overflow-hidden bg-[#071b16] text-[#f4f0df]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-90"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 82% 4%, rgba(166,190,92,.22), transparent 34%), radial-gradient(ellipse at 8% 52%, rgba(35,91,67,.48), transparent 42%), linear-gradient(145deg, #071b16 0%, #102b21 48%, #07140f 100%)",
        }}
      />
      <div className="relative px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="flex items-center justify-between gap-4 border-b border-[#d6d2b2]/20 pb-4">
          <span className="text-[10px] tracking-[.34em] text-[#c8d59a] sm:text-xs">
            ASTRÉE / VISUAL CAMPAIGN
          </span>
          <span className="text-[10px] tracking-[.24em] text-[#c8b985] sm:text-xs">
            STUDY Nº 01
          </span>
        </div>

        <div className="grid gap-7 py-9 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-3 text-[10px] tracking-[.4em] text-[#b8c878] sm:text-xs">
              THE WORLD IN EMERALD
            </p>
            <h2 className="font-serif text-4xl leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-7xl">
              The Emerald
              <span className="block pl-[.8em] italic text-[#c7d39b]">Hour.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#e2e4d4]/75 sm:text-base">
              A cinematic jewellery campaign shaped by emerald tones, sculptural light and the
              quiet drama of precious objects.
            </p>
            <p lang="fa" dir="rtl" className="font-persian mt-3 max-w-xl text-right text-sm leading-8 text-[#dce6c5]/85">
              این پروژه یک کمپین مفهومی برای نمایش جواهرات در فضایی سینمایی و زمردی است. دو ویدیوی کوتاه، در کنار پنج تصویر محصول و فشن، یک روایت بصری یکپارچه می‌سازند؛ با تمرکز بر نور، بافت و درخشش جزئیات. توسعه‌ی تصاویر و فضای بصری پروژه با کمک ابزارهای هوش مصنوعی انجام شده است.
            </p>
          </div>
          <div className="border-l border-[#c8b985]/40 pl-4 text-[10px] leading-5 tracking-[.18em] text-[#c8b985]">
            <span className="block">FASHION</span>
            <span className="block">JEWELLERY</span>
            <span className="block">MOTION</span>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_.75fr] lg:items-start">
          <div className="group relative overflow-hidden border border-[#d6d2b2]/20 bg-black/30 p-2 shadow-[0_24px_70px_rgba(0,0,0,.32)]">
            <video
              controls
              playsInline
              preload="metadata"
              className="max-h-[780px] w-full bg-black/30 object-contain"
              aria-label="ASTRÉE — The Emerald Hour campaign film"
            >
              <source src={astreeMainVideo} type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <div className="flex items-center justify-between px-2 pb-1 pt-3 text-[9px] tracking-[.2em] text-[#c8d59a]/75">
              <span>CAMPAIGN FILM</span>
              <span>01 / 02</span>
            </div>
          </div>
          <div className="border border-[#d6d2b2]/20 bg-[#dfe5c9]/[.04] p-2">
            <video
              controls
              playsInline
              preload="metadata"
              className="max-h-[620px] w-full bg-black/30 object-contain"
              aria-label="ASTRÉE — The Emerald Hour model film"
            >
              <source src={astreeModelVideo} type="video/mp4" />
              Your browser does not support the video element.
            </video>
            <div className="flex items-center justify-between px-2 pb-1 pt-3 text-[9px] tracking-[.2em] text-[#c8d59a]/75">
              <span>MODEL STUDY</span>
              <span>02 / 02</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-end justify-between gap-4 border-b border-[#d6d2b2]/20 pb-4">
          <div>
            <p className="text-[9px] tracking-[.34em] text-[#b8c878]">OBJECTS & DETAILS</p>
            <h3 className="mt-2 font-serif text-2xl italic tracking-wide sm:text-3xl">
              Fragments of emerald
            </h3>
          </div>
          <span className="hidden text-[9px] tracking-[.2em] text-[#c8b985]/70 sm:block">
            FIVE CAMPAIGN VISUALS
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
          {astreeStills.map((still, index) => (
            <a
              key={still.src}
              href={still.src}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative block overflow-hidden border border-[#d6d2b2]/15 bg-[#10251d] p-2 transition duration-500 hover:-translate-y-1 hover:border-[#c8d59a]/60 hover:shadow-[0_18px_40px_rgba(0,0,0,.28)] ${index === 2 ? "col-span-2 lg:col-span-2" : "lg:col-span-1"}`}
              aria-label={`Open full-size image: ${still.label}`}
            >
              <div className="flex min-h-[190px] items-center justify-center bg-black/15 sm:min-h-[240px]">
                <img
                  src={still.src}
                  alt={still.alt}
                  loading="lazy"
                  className="max-h-[360px] w-full object-contain transition duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3">
                <span className="text-[9px] tracking-[.12em] text-[#e5e6d9]/80">
                  {still.label}
                </span>
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0 text-[#c8b985]" />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#d6d2b2]/20 pt-5 text-[10px] leading-6 tracking-[.12em] text-[#e2e4d4]/60 sm:flex-row sm:items-center sm:justify-between">
          <span>SELF-DIRECTED AI-ASSISTED CAMPAIGN CONCEPT</span>
          <span className="text-[#c8b985]">ART DIRECTION · VISUAL DEVELOPMENT · MOTION</span>
        </div>
      </div>
    </figure>
  );
}
function SetareFashionFilmGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <video
        controls
        playsInline
        preload="metadata"
        className="mx-auto max-h-[720px] w-full bg-card object-contain"
      >
        <source src={setareFashionFilmVideo} type="video/mp4" />
        Your browser does not support the video element.
      </video>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Setare Fashion House · Autumn Collection · Self-directed fashion film
      </figcaption>
    </figure>
  );
}

const junoonSquares = [
  {
    src: assetUrl(junoonGhostship.url),
    alt: "Documentary crime-podcast cover exploration: Ghostship case",
  },
  {
    src: assetUrl(junoonMcnally.url),
    alt: "Documentary crime-podcast cover exploration: McNally case",
  },
  {
    src: assetUrl(junoonRogers.url),
    alt: "Documentary crime-podcast cover exploration: Rogers case",
  },
  {
    src: assetUrl(junoonUnterweger.url),
    alt: "Documentary crime-podcast cover exploration: Unterweger case",
  },
];

const kmsSlides = [
  {
    src: assetUrl(kms1.url),
    alt: "Slide 01 of 05: The digital experience — Khaneh Mod Setareh storefront cover",
  },
  {
    src: assetUrl(kms2.url),
    alt: "Slide 02 of 05: One brand, two screens — desktop and mobile header side by side",
  },
  {
    src: assetUrl(kms3.url),
    alt: "Slide 03 of 05: The visual system — colour palette, typeface and hierarchy",
  },
  { src: assetUrl(kms4.url), alt: "Slide 04 of 05: The complete experience — full page layout" },
  { src: assetUrl(kms5.url), alt: "Slide 05 of 05: The final note — closing slide" },
];
function KhanehModGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <ol className="grid gap-3 sm:grid-cols-2">
        {kmsSlides.map((img, i) => (
          <li key={img.src} className={i === 0 ? "sm:col-span-2" : ""}>
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="aspect-[4/5] w-full bg-card object-contain"
            />
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Presentation slides 01–05 · Khaneh Mod Setareh ecommerce visual design exploration by
        Setareh Rahimi.
      </figcaption>
    </figure>
  );
}

function KhanehShalvarGallery() {
  const looks = [
    {
      title: "Navy Ribbed Turtleneck",
      images: [
        {
          label: "Original · Tailor’s Dummy",
          src: "/assets/portfolio/shalvar-1.webp",
        },
        {
          label: "Ghost Mannequin",
          src: "/assets/portfolio/shalvar-2.webp",
        },
        {
          label: "On-Model Fit",
          src: "/assets/portfolio/shalvar-3.webp",
        },
      ],
    },
    {
      title: "Grey Ribbed Turtleneck",
      images: [
        {
          label: "Original · Tailor’s Dummy",
          src: "/assets/portfolio/shalvar-4.webp",
        },
        {
          label: "Ghost Mannequin",
          src: "/assets/portfolio/shalvar-5.webp",
        },
        {
          label: "On-Model Fit",
          src: "/assets/portfolio/shalvar-6.webp",
        },
      ],
    },
  ];

  return (
    <figure className="space-y-8 border-t border-rule pt-6">
      {looks.map((look) => (
        <section key={look.title} className="space-y-3">
          <h3 className="eyebrow text-foreground">{look.title} · Product Transformation</h3>
          <ol className="grid gap-3 sm:grid-cols-3">
            {look.images.map((image) => (
              <li key={image.label} className="border border-rule bg-card p-3">
                <img
                  src={image.src}
                  alt={`${look.title} — ${image.label}`}
                  loading="lazy"
                  className="aspect-[3/4] w-full bg-background/50 object-contain"
                />
                <p className="mt-3 border-t border-rule pt-2 text-center font-mono text-xs text-muted-foreground">
                  {image.label}
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        Product image transformation · Original tailor’s dummy, ghost mannequin and on-model
        presentation.
      </figcaption>
    </figure>
  );
}

const chocolateImages = [
  {
    src: "/assets/portfolio/chocolate/01.jpg",
    alt: "Handmade chocolate — selected product photograph 01",
  },
  {
    src: "/assets/portfolio/chocolate/02.jpg",
    alt: "Handmade chocolate — selected product photograph 02",
  },
  {
    src: "/assets/portfolio/chocolate/03.jpeg",
    alt: "Handmade chocolate — selected product photograph 03",
  },
  {
    src: "/assets/portfolio/chocolate/04.jpeg",
    alt: "Handmade chocolate — selected product photograph 04",
  },
  {
    src: "/assets/portfolio/chocolate/05.jpeg",
    alt: "Handmade chocolate — selected product photograph 05",
  },
  {
    src: "/assets/portfolio/chocolate/06.png",
    alt: "Handmade chocolate — selected product photograph 06",
  },
  {
    src: "/assets/portfolio/chocolate/07.png",
    alt: "Handmade chocolate — selected product photograph 07",
  },
];

function ChocolateMakingGallery() {
  return (
    <figure className="space-y-8 border-t border-rule pt-6">
      <section className="space-y-3">
        <div>
          <h3 className="font-display text-2xl">Selected Chocolate Imagery</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Independent product and detail photographs · Seven selected images
          </p>
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {chocolateImages.map((image, index) => (
            <li key={image.src} className={index === 0 ? "col-span-2 sm:col-span-1" : ""}>
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="max-h-[620px] w-full bg-card object-contain"
              />
            </li>
          ))}
        </ol>
      </section>
      <section className="space-y-3 border-t border-rule pt-6">
        <div>
          <p className="eyebrow">Behind the Process</p>
          <h3 className="font-display text-2xl">Making the Chocolate</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            A video documenting the chocolate-making process
          </p>
        </div>
        <video
          controls
          playsInline
          preload="none"
          className="max-h-[720px] w-full bg-card object-contain"
          aria-label="Behind the process: making handmade chocolate"
        >
          <source
            src="https://www.dropbox.com/scl/fi/qgoayvi0tbrq3um40gweb/lv_0_20261126205719.mp4?rlkey=zqfk82nbyrp90pa7i8wlm4io1&raw=1"
            type="video/mp4"
          />
          Your browser does not support HTML video playback.
        </video>
        <a
          href="https://www.dropbox.com/scl/fi/qgoayvi0tbrq3um40gweb/lv_0_20261126205719.mp4?rlkey=zqfk82nbyrp90pa7i8wlm4io1&dl=0"
          target="_blank"
          rel="noreferrer"
          className="inline-flex text-sm underline underline-offset-4"
        >
          Open video in Dropbox
        </a>
      </section>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        Chocolate Making · Selected product imagery and process documentation
      </figcaption>
    </figure>
  );
}

const touchUpsPairs = [
  {
    title: "Food retouch 01",
    before: "/assets/portfolio/touch-food1-before.webp",
    after: "/assets/portfolio/touch-food1-after.webp",
  },
  {
    title: "Food retouch 02",
    before: "/assets/portfolio/touch-food2-before.webp",
    after: "/assets/portfolio/touch-food2-after.webp",
  },
  {
    title: "Food retouch 03",
    before: "/assets/portfolio/touch-food3-before.webp",
    after: "/assets/portfolio/touch-food3-after.webp",
  },
  {
    title: "Food retouch 04",
    before: "/assets/portfolio/touch-food4-before.webp",
    after: "/assets/portfolio/touch-food4-after.webp",
  },
  {
    title: "Coffee retouch 01",
    before: "/assets/portfolio/touch-coffee-before.webp",
    after: "/assets/portfolio/touch-coffee-after.webp",
  },
];

const chenjehLogoMotion = "/assets/portfolio/chenjeh-logo-motion.mp4";

function TouchUpsGallery() {
  return (
    <figure className="space-y-8 border-t border-rule pt-6">
      <section className="space-y-4">
        <div>
          <h3 className="font-display text-2xl">Food Photo Retouching</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Original and retouched restaurant food photography · Before / After
          </p>
        </div>
        <ol className="space-y-6">
          {touchUpsPairs.map((pair, index) => (
            <li key={pair.title} className="space-y-3">
              <h4 className="eyebrow">
                {String(index + 1).padStart(2, "0")} / {pair.title}
              </h4>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="min-w-0">
                  <img
                    src={pair.before}
                    alt={`${pair.title} — original food photograph before retouching`}
                    loading="lazy"
                    className="w-full bg-card object-contain"
                  />
                  <p className="mt-2 text-center font-mono text-xs text-muted-foreground">BEFORE</p>
                </div>
                <div className="min-w-0">
                  <img
                    src={pair.after}
                    alt={`${pair.title} — retouched food photograph after editing`}
                    loading="lazy"
                    className="w-full bg-card object-contain"
                  />
                  <p className="mt-2 text-center font-mono text-xs text-muted-foreground">AFTER</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="space-y-4 border-t border-rule pt-6">
        <div>
          <h3 className="font-display text-2xl">AI-assisted Visual Reconstruction</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Tea photograph · Original scene and AI-assisted reconstruction · Before / After
          </p>
        </div>
        <img
          src={touchUpsCover}
          alt="Tea photograph before and AI-assisted visual reconstruction after"
          loading="lazy"
          className="w-full bg-card object-contain"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          The AFTER is an AI-assisted reconstruction based on the original photograph, not a
          pixel-level retouch of the original file.
        </p>
      </section>
      <section className="space-y-3 border-t border-rule pt-6">
        <div>
          <h3 className="font-display text-2xl">Chenjeh — Logo Motion</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Motion treatment of the restaurant's static logo
          </p>
        </div>
        <video controls playsInline preload="metadata" className="max-h-[560px] w-full bg-card">
          <source src={chenjehLogoMotion} type="video/mp4" />
          Your browser does not support the video element.
        </video>
      </section>
      <figcaption className="text-xs leading-relaxed text-muted-foreground">
        Restaurant food photo retouching and logo motion · Chenjeh
      </figcaption>
    </figure>
  );
}

function StillnessGallery() {
  const stills = [
    "/assets/portfolio/stillness-1.webp",
    "/assets/portfolio/stillness-2.webp",
    "/assets/portfolio/stillness-3.webp",
    "/assets/portfolio/stillness-4.webp",
    "/assets/portfolio/stillness-5.webp",
    "/assets/portfolio/stillness-6.webp",
  ];
  const motion = [
    {
      title: "Motion study 01",
      href: "/assets/portfolio/stillness-motion-1.mp4",
      poster: "/assets/portfolio/stillness-2.webp",
    },
    {
      title: "Motion study 02",
      href: "/assets/portfolio/stillness-motion-2.mp4",
      poster: "/assets/portfolio/stillness-3.webp",
    },
  ];
  return (
    <div className="space-y-8 border-t border-rule pt-5">
      <section className="space-y-3">
        <div>
          <p className="eyebrow">01 / Motion studies</p>
          <h3 className="font-display text-2xl">Moving through stillness</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Two motion pieces · open to play in Dropbox
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {motion.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border border-rule"
            >
              <div className="relative aspect-video overflow-hidden bg-card">
                <img
                  src={item.poster}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/20 text-white">
                  <span className="grid size-12 place-items-center rounded-full border border-white/80 text-xl">
                    ▶
                  </span>
                </span>
              </div>
              <p className="flex items-center justify-between p-3 text-sm">
                <span>{item.title}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </p>
            </a>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <div>
          <p className="eyebrow">02 / Still imagery</p>
          <h3 className="font-display text-2xl">Spaces for pause</h3>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {stills.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Wellness and meditation environment concept ${index + 1}`}
              loading="lazy"
              className="aspect-[4/5] w-full bg-card object-cover"
            />
          ))}
        </div>
      </section>
    </div>
  );
}

const coffeeAssetsCover =
  "https://www.dropbox.com/scl/fi/niwau2i7okvwh0o2whh2v/ai-image-generator-1.jpg?rlkey=buddyp8xmtvpwkjzbutdnvd60&raw=1";

const coffeeAssetImages = ["/assets/portfolio/coffee-2.webp", "/assets/portfolio/coffee-3.webp"];
const randomPiecesImages = [
  "/assets/portfolio/random-1.webp",
  "/assets/portfolio/random-2.webp",
  "/assets/portfolio/random-3.webp",
  "/assets/portfolio/random-4.webp",
  "/assets/portfolio/random-5.webp",
  "/assets/portfolio/random-6.webp",
  "/assets/portfolio/random-7.webp",
  "/assets/portfolio/random-8.webp",
  "/assets/portfolio/random-9.webp",
  "/assets/portfolio/random-10.webp",
  "/assets/portfolio/random-11.webp",
  "/assets/portfolio/random-12.webp",
];

function RandomPiecesGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {randomPiecesImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Random Pieces poster artwork ${index + 1}`}
            loading="lazy"
            className="aspect-[3/4] w-full bg-card object-contain"
          />
        ))}
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Random Pieces · Selected poster works and graphic experiments
      </figcaption>
    </figure>
  );
}

function CoffeeAssetsGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {coffeeAssetImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Coffee visual asset ${index + 1}`}
            loading="lazy"
            className="aspect-[4/5] w-full bg-card object-cover"
          />
        ))}
      </div>
      <section className="mt-8 space-y-3">
        <div>
          <h3 className="font-display text-2xl">From Bean to Espresso</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            A short film following the espresso process — from whole beans and grinding to the final
            extraction.
          </p>
        </div>
        <div className="aspect-video w-full overflow-hidden bg-card">
          <video
            controls
            playsInline
            preload="metadata"
            aria-label="Espresso preparation from coffee beans to final extraction"
            className="h-full w-full object-contain"
          >
            <source
              src="https://d2ol7oe51mr4n9.cloudfront.net/user_3Fw2wGhFNYuCWeWgkK1Dh6MD224/44248333-f525-47ec-a054-e6b9d5a94fa7.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML video playback.
          </video>
        </div>
      </section>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Coffee Rituals · Selected visual explorations and espresso process film
      </figcaption>
    </figure>
  );
}

function JunoonGallery() {
  return (
    <figure className="border-t border-rule pt-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <img
          src={assetUrl(junoonPoster.url)}
          alt="Vertical evidence-file style poster exploration with Junoon stamp"
          loading="lazy"
          className="h-full w-full bg-card object-contain"
        />
        <div className="grid grid-cols-2 content-start gap-3">
          {junoonSquares.map((img) => (
            <img
              key={img.src}
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="aspect-square w-full bg-card object-contain"
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Visual design explorations by Setareh Rahimi · created during a recent team collaboration ·
        not the podcast's original identity.
      </figcaption>
    </figure>
  );
}

function PageLinks() {
  return (
    <ul className="mt-5 flex flex-wrap gap-3" aria-label="Nikmehr Instagram pages">
      {nikmehrWork.pages.map((page) => (
        <li key={page.name}>
          {page.href && (
            <Button
              asChild
              variant="outline"
              className="h-auto gap-2 rounded-none border-foreground bg-transparent px-4 py-2 font-normal shadow-none hover:bg-foreground hover:text-background"
            >
              <a href={page.href} target="_blank" rel="noopener noreferrer">
                <span dir="rtl">{page.name}</span>
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only">(opens Instagram in a new tab)</span>
              </a>
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}

function PublishedExamples({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      className={
        compact ? "mt-4 grid gap-3 sm:grid-cols-2" : "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      }
    >
      {work.map((reel, index) => (
        <li key={reel.id}>
          <a
            href={reel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-44 flex-col justify-between border border-rule bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")} / 04
              </span>
              <span className="eyebrow">
                {reel.platform} · {reel.kind}
              </span>
            </div>
            <div className="mt-8 flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-xl leading-tight">{reel.label}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors group-hover:text-accent">
                  View original reel <ArrowUpRight className="size-3" aria-hidden="true" />
                </span>
              </div>
              <ArrowUpRight
                className="size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

const categoryGroups = [
  {
    id: "campaign-motion",
    title: "Campaign & Motion",
    subtitle: "Campaign concepts, films & media content",
    cover: astreeCampaignFallback,
    projectIds: ["parla-perfume-ad", "setare-fashion-house-film", "nikmehr", "astree-emerald-hour"],
  },
  {
    id: "fashion-brand-worlds",
    title: "Fashion & Brand Worlds",
    subtitle: "Fashion identity, campaigns & digital storefronts",
    cover:
      "https://www.dropbox.com/scl/fi/0i11h61bf2v55as0rqzrw/portfolio_card_branding_v2.jpg?rlkey=86qbjl7b25lfco4yvtvbrlh6x&raw=1",
    projectIds: ["khaneh-shalvar", "khaneh-mod-setareh"],
  },
  {
    id: "character-visual-exploration",
    title: "Character & Visual Exploration",
    subtitle: "Original characters, graphic studies & experiments",
    cover: sayehArtwork,
    projectIds: ["sayeh-character-design", "random-pieces"],
  },
  {
    id: "products-image-making",
    title: "Products & Image-making",
    subtitle: "Product concepts, packaging & visual assets",
    cover: turquoiseCover,
    projectIds: ["moodbean", "turquoise-jewelry-set", "turkish-coffee-packaging"],
  },
  {
    id: "spaces-environments",
    title: "Spaces & Environments",
    subtitle: "Atmosphere, wellness & spatial visual worlds",
    cover:
      "https://www.dropbox.com/scl/fi/v0modiigtebmdqcswhswt/portfolio_card_spatial_3d_v3.jpg?rlkey=l3w6cucxhi28ntu0h03rvk3m3&raw=1",
    projectIds: ["stillness-wellness-spaces"],
  },
];

// The newest featured project is the ASTRÉE campaign.
const latestPostId = "astree-emerald-hour";

export function SelectedWork() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [deepLinkedProject, setDeepLinkedProject] = useState<string | null>(null);
  const latestPost = projects.find((project) => project.id === latestPostId);
  const latestPostGroup = categoryGroups.find((group) => group.projectIds.includes(latestPostId));

  useEffect(() => {
    const projectId = window.location.hash.match(/^#project-(.+)$/)?.[1];
    if (!projectId) return;
    const group = categoryGroups.find((item) => item.projectIds.includes(projectId));
    if (group) {
      setOpenCategory(group.id);
    }
  }, []);

  useEffect(() => {
    const projectId = window.location.hash.match(/^#project-(.+)$/)?.[1];
    if (!projectId) return;
    const group = categoryGroups.find((item) => item.projectIds.includes(projectId));
    if (group?.id !== openCategory) return;
    // Let the selected category render its Dialog instances before opening one.
    requestAnimationFrame(() => {
      setDeepLinkedProject(projectId);
      document
        .getElementById(`project-${projectId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }, [openCategory]);

  return (
    <>
      {latestPost && latestPostGroup && (
        <section
          className="mb-10 overflow-hidden border border-rule bg-card"
          aria-labelledby="latest-post-title"
        >
          <button
            type="button"
            onClick={() => {
              window.history.replaceState(null, "", `#project-${latestPost.id}`);
              setOpenCategory(latestPostGroup.id);
              setDeepLinkedProject(latestPost.id);
            }}
            className="grid w-full text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:grid-cols-[1fr_0.9fr]"
            aria-label={`Open latest project: ${latestPost.title}`}
          >
            <span className="flex flex-col justify-between gap-8 p-5 md:p-8">
              <span>
                <span className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 bg-accent px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-accent-foreground">
                    <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                    NEW
                  </span>
                  <span className="eyebrow">JUST DROPPED · LATEST WORK</span>
                </span>
                <span
                  id="latest-post-title"
                  className="mt-6 block font-display text-3xl leading-tight md:text-5xl"
                >
                  {latestPost.title}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 border-b border-foreground pb-2 text-sm font-medium">
                Explore the latest project <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </span>
            <span className="relative block min-h-[240px] overflow-hidden bg-background md:min-h-[340px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster={astreeCampaignFallback}
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              >
                <source src={astreeMainVideo} type="video/mp4" />
              </video>
            </span>
          </button>
        </section>
      )}
      <div className="portfolio-work-stage">
        {categoryGroups.map((group) => {
          const groupedProjects = group.projectIds
            .map((id) => projects.find((project) => project.id === id))
            .filter((project): project is (typeof projects)[number] => Boolean(project));
          return (
            <section
              key={group.id}
              className="portfolio-category-section"
              aria-labelledby={`category-${group.id}`}
            >
              <button
                type="button"
                className="portfolio-category-card w-full text-left"
                aria-expanded={openCategory === group.id}
                aria-controls={`projects-${group.id}`}
                onClick={() => setOpenCategory(openCategory === group.id ? null : group.id)}
              >
                <img
                  className="portfolio-category-card__image"
                  src={group.cover}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <span className="portfolio-category-card__index">
                  {String(categoryGroups.indexOf(group) + 1).padStart(2, "0")} / SELECTED WORK
                </span>
                <span className="portfolio-category-card__title" id={`category-${group.id}`}>
                  {group.title}
                </span>
                <span className="portfolio-category-card__footer">
                  <span>{group.subtitle}</span>
                  <span className="portfolio-category-card__arrow" aria-hidden="true">
                    {openCategory === group.id ? "↗" : "↘"}
                  </span>
                </span>
              </button>
              {openCategory === group.id && (
                <div className="portfolio-carousel-shell">
                  <button
                    type="button"
                    className="portfolio-carousel-arrow portfolio-carousel-arrow--prev"
                    aria-label={`Previous projects in ${group.title}`}
                    onClick={() =>
                      document
                        .getElementById(`projects-${group.id}`)
                        ?.scrollBy({ left: -420, behavior: "smooth" })
                    }
                  >
                    ←
                  </button>
                  <ol
                    id={`projects-${group.id}`}
                    className="portfolio-work-grid"
                    tabIndex={0}
                    aria-label={`${group.title} projects`}
                  >
                    {groupedProjects.map((project, projectIndex) => (
                      <li
                        key={project.id}
                        className={`portfolio-work-item portfolio-work-item--${(projectIndex % 6) + 1}`}
                      >
                        <Dialog
                          open={deepLinkedProject === project.id}
                          onOpenChange={(isOpen) =>
                            setDeepLinkedProject(isOpen ? project.id : null)
                          }
                        >
                          <article
                            id={`project-${project.id}`}
                            className="portfolio-work-card flex h-full flex-col"
                          >
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                aria-label={`View ${project.title} project`}
                                className="portfolio-cover-trigger group relative flex h-auto w-full flex-col items-stretch justify-between gap-4 whitespace-normal rounded-none bg-transparent p-0 text-left font-normal hover:bg-transparent"
                              >
                                <span className="sr-only">Open project: {project.title}</span>
                                <span
                                  className="portfolio-art-frame"
                                  data-project={project.id}
                                  data-index={String(projectIndex + 1).padStart(2, "0")}
                                  onPointerDown={(event) => {
                                    if (project.id !== "stillness-wellness-spaces") return;
                                    const frame = event.currentTarget;
                                    const rect = frame.getBoundingClientRect();
                                    frame.style.setProperty(
                                      "--ripple-x",
                                      `${((event.clientX - rect.left) / rect.width) * 100}%`,
                                    );
                                    frame.style.setProperty(
                                      "--ripple-y",
                                      `${((event.clientY - rect.top) / rect.height) * 100}%`,
                                    );
                                    frame.classList.remove("is-rippling");
                                    void frame.offsetWidth;
                                    frame.classList.add("is-rippling");
                                  }}
                                >
                                  {project.id === "astree-emerald-hour" ? (
                                    <video
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      preload="metadata"
                                      poster={astreeCampaignFallback}
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-cover"
                                    >
                                      <source src={astreeMainVideo} type="video/mp4" />
                                    </video>
                                  ) : project.id === "jewel-edit" ? (
                                    <span className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#211b20]">
                                      <img
                                        src={jewelEditCover}
                                        alt=""
                                        aria-hidden="true"
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                                      />
                                    </span>
                                  ) : project.id === "chocolate-making" ? (
                                    <img
                                      src={chocolateImages[0]?.src ?? ""}
                                      alt=""
                                      aria-hidden="true"
                                      loading="lazy"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "touch-ups" ? (
                                    <img
                                      src={touchUpsCover}
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "stillness-wellness-spaces" ? (
                                    <img
                                      src="/assets/portfolio/stillness-2.webp"
                                      alt=""
                                      aria-hidden="true"
                                      loading="lazy"
                                      className="min-h-0 flex-1 w-full bg-card object-cover"
                                    />
                                  ) : project.id === "sayeh-character-design" ? (
                                    <img
                                      src={sayehArtwork}
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "junoon-podcast" ? (
                                    <img
                                      src={assetUrl(junoonPoster.url)}
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full object-contain"
                                    />
                                  ) : project.id === "khaneh-mod-setareh" ? (
                                    <img
                                      src="https://www.dropbox.com/scl/fi/cv8n8v95qob28spz7hw9s/file_000000001e08820aba357c22c6315627.png?rlkey=yaf88ili4km1o2vpxi6usg52h&raw=1"
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "visual-identity-case-study" ? (
                                    <span className="relative flex min-h-0 flex-1 flex-col justify-between overflow-hidden border-y border-rule py-5">
                                      <span className="eyebrow">VISUAL IDENTITY / CASE STUDY</span>
                                      <span className="font-display text-5xl leading-none tracking-tight text-accent md:text-7xl">
                                        FORM
                                        <br />
                                        <span className="text-foreground">IN SYSTEM</span>
                                      </span>
                                      <span className="text-xs text-muted-foreground">
                                        View original LinkedIn publication
                                      </span>
                                    </span>
                                  ) : project.id === "khaneh-shalvar" ? (
                                    <img
                                      src="https://www.dropbox.com/scl/fi/9opb0khn2jedpgufmwtvl/copilot_image_1794860807764.png?rlkey=1rebrjfdhj9dqjbevync482ub&raw=1"
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "random-pieces" ? (
                                    <span className="random-pieces-cover" aria-hidden="true">
                                      <span className="random-pieces-cover__top">
                                        INDEPENDENT GRAPHIC ARCHIVE <b>RP—08</b>
                                      </span>
                                      <span className="random-pieces-cover__letters">
                                        R<span>/</span>P
                                      </span>
                                      <span className="random-pieces-cover__shape random-pieces-cover__shape--one" />
                                      <span className="random-pieces-cover__shape random-pieces-cover__shape--two" />
                                      <span className="random-pieces-cover__shape random-pieces-cover__shape--three" />
                                      <span className="random-pieces-cover__bottom">
                                        POSTERS / COMPOSITIONS / EXPERIMENTS
                                      </span>
                                    </span>
                                  ) : project.id === "moodbean" ? (
                                    <img
                                      src={coffeeAssetsCover}
                                      alt="Coffee Assets cover — specialty coffee visual"
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "turkish-coffee-packaging" ? (
                                    <img
                                      src={turkishCoffeeCover}
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "turquoise-jewelry-set" ? (
                                    <img
                                      src={turquoiseCover}
                                      alt=""
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full object-contain"
                                    />
                                  ) : project.id === "parla-perfume-ad" ? (
                                    <img
                                      src="https://www.dropbox.com/scl/fi/8y91i4ep19hykupkpg3tj/lv_0_20261119214004.jpg?rlkey=yfk7l4lwc8pnxis336n27rpoz&raw=1"
                                      alt=""
                                      aria-hidden="true"
                                      loading="lazy"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : project.id === "setare-fashion-house-film" ? (
                                    <video
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      preload="metadata"
                                      aria-hidden="true"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    >
                                      <source src={setareFashionFilmVideo} type="video/mp4" />
                                    </video>
                                  ) : project.id === "nikmehr" ? (
                                    <img
                                      src="/assets/portfolio/nikmehr-v2.webp"
                                      alt="1001 show cover artwork"
                                      aria-hidden="true"
                                      loading="lazy"
                                      className="min-h-0 flex-1 w-full bg-card object-contain"
                                    />
                                  ) : (
                                    <span className="flex min-h-0 flex-1 flex-col justify-center gap-4 border-y border-rule py-6">
                                      <span className="eyebrow text-muted-foreground">
                                        {project.category}
                                      </span>
                                      <span className="font-display text-3xl leading-tight text-accent md:text-4xl">
                                        {project.coverLabel}
                                      </span>
                                      <span className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                                        {project.role}
                                      </span>
                                    </span>
                                  )}
                                  {project.id === "parla-perfume-ad" && (
                                    <span className="portfolio-art-frame__motif">
                                      <Sparkles />
                                    </span>
                                  )}
                                  {project.id === "moodbean" && (
                                    <span className="portfolio-art-frame__motif">
                                      <Coffee />
                                    </span>
                                  )}
                                  {project.id === "random-pieces" && (
                                    <span className="portfolio-art-frame__motif">
                                      <BookOpen />
                                    </span>
                                  )}
                                  {project.id === "turquoise-jewelry-set" && (
                                    <span className="portfolio-art-frame__motif">
                                      <Gem />
                                    </span>
                                  )}
                                  {project.id === "stillness-wellness-spaces" && (
                                    <span className="portfolio-art-frame__motif">
                                      <Flower2 />
                                    </span>
                                  )}
                                </span>
                                <span className="border-t border-rule pt-4 font-display text-3xl leading-tight md:text-4xl">
                                  {project.title}
                                </span>
                              </Button>
                            </DialogTrigger>
                          </article>
                          <DialogContent
                            className={`z-[70] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${project.id === "jewel-edit" ? "max-w-[min(96vw,900px)]" : "max-w-3xl"} gap-5 overflow-y-auto rounded-none p-6 shadow-none sm:rounded-none md:p-10`}
                          >
                            <p className="eyebrow pr-8">
                              {project.category} ·{" "}
                              {project.status === "exploration"
                                ? "Exploration"
                                : project.status === "team-collaboration"
                                  ? "Recent team collaboration"
                                  : "Verified role"}
                            </p>
                            <DialogTitle className="pr-6 font-display text-3xl font-normal leading-tight tracking-normal md:text-5xl">
                              {project.title}
                            </DialogTitle>
                            <DialogDescription className="text-base leading-relaxed">
                              {project.context}
                            </DialogDescription>
                            <dl className="border-t border-rule pt-5">
                              <dt className="eyebrow">Role</dt>
                              <dd className="mt-2 text-accent">{project.role}</dd>
                              <dt className="eyebrow mt-6">Scope</dt>
                              <dd>
                                <ul className="mt-2 space-y-2">
                                  {project.scope.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                                      <span aria-hidden="true" className="text-accent">
                                        —
                                      </span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </dd>
                            </dl>
                            {project.id === "khaneh-shalvar" && (
                              <section className="border-t border-rule pt-5">
                                <p className="eyebrow">Autumn campaign line</p>
                                <p
                                  lang="fa"
                                  dir="rtl"
                                  className="font-persian mt-3 text-right text-lg leading-loose text-foreground"
                                >
                                  از صفر تا صد استایل پاییزت رو از خانه شلوار بخر
                                </p>
                              </section>
                            )}
                            {project.id === "jewel-edit" && (
                              <JewelContinuousGallery slides={gallerySlides} />
                            )}
                            {project.id === "chocolate-making" && <ChocolateMakingGallery />}
                            {project.id === "touch-ups" && <TouchUpsGallery />}
                            {project.id === "stillness-wellness-spaces" && <StillnessGallery />}
                            {project.id === "astree-emerald-hour" && <AstreeCampaignGallery />}
                            {project.id === "parla-perfume-ad" && <ParlaGallery />}
                            {project.id === "sayeh-character-design" && <SayehGallery />}
                            {project.id === "khaneh-shalvar" && <KhanehShalvarGallery />}
                            {project.id === "random-pieces" && <RandomPiecesGallery />}
                            {project.id === "moodbean" && <CoffeeAssetsGallery />}
                            {project.id === "junoon-podcast" && <JunoonGallery />}
                            {project.tracks?.map((track) => (
                              <section key={track.title} className="border-t border-rule pt-5">
                                <h3 className="font-display text-2xl">{track.title}</h3>
                                <p className="eyebrow mt-2">{track.label}</p>
                                <ul className="mt-3 space-y-2">
                                  {track.items.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm leading-relaxed">
                                      <span aria-hidden="true" className="text-accent">
                                        —
                                      </span>
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </section>
                            ))}
                            {project.id === "visual-identity-case-study" && project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit items-center gap-2 border border-foreground px-4 py-3 text-sm transition-colors hover:bg-foreground hover:text-background"
                              >
                                View original LinkedIn case study{" "}
                                <ArrowUpRight aria-hidden="true" className="size-4" />
                              </a>
                            )}
                            {project.id === "turkish-coffee-packaging" && project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit items-center gap-2 border border-foreground px-4 py-3 text-sm transition-colors hover:bg-foreground hover:text-background"
                              >
                                View original LinkedIn packaging project
                                <ArrowUpRight aria-hidden="true" className="size-4" />
                              </a>
                            )}
                            {project.id === "moodbean" && project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit items-center gap-2 border border-foreground px-4 py-3 text-sm transition-colors hover:bg-foreground hover:text-background"
                              >
                                Explore the live coffee finder
                                <ArrowUpRight aria-hidden="true" className="size-4" />
                              </a>
                            )}
                            {project.id === "khaneh-mod-setareh" && <KhanehModGallery />}
                            {project.id === "turquoise-jewelry-set" && <TurquoiseJewelryGallery />}
                            {project.id === "setare-fashion-house-film" && (
                              <SetareFashionFilmGallery />
                            )}
                            <p className="border-t border-rule pt-5 text-sm leading-relaxed text-muted-foreground">
                              {project.note}
                            </p>
                            {project.id === "nikmehr" && (
                              <>
                                <PageLinks />
                                <section className="mt-6 border-t border-rule pt-5">
                                  <p className="eyebrow">Selected published content</p>
                                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
                                    Published examples associated with the Nikmehr coordination and
                                    publishing role; not attributed to either page individually.
                                  </p>
                                  <PublishedExamples compact />
                                </section>
                              </>
                            )}
                          </DialogContent>
                        </Dialog>
                      </li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    className="portfolio-carousel-arrow portfolio-carousel-arrow--next"
                    aria-label={`Next projects in ${group.title}`}
                    onClick={() =>
                      document
                        .getElementById(`projects-${group.id}`)
                        ?.scrollBy({ left: 420, behavior: "smooth" })
                    }
                  >
                    →
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

/**
 * Reuse the verified project galleries on their dedicated, indexable case-study routes.
 * The legacy modal gallery remains unmounted from the homepage showcase.
 */
export function ProjectMedia({ projectId }: { projectId: string }) {
  switch (projectId) {
    case "astree-emerald-hour":
      return <AstreeCampaignGallery />;
    case "parla-perfume-ad":
      return <ParlaGallery />;
    case "sayeh-character-design":
      return <SayehGallery />;
    case "setare-fashion-house-film":
      return <SetareFashionFilmGallery />;
    case "khaneh-shalvar":
      return (
        <>
          <section className="border-t border-rule pt-5">
            <p className="eyebrow">Autumn campaign line</p>
            <p lang="fa" dir="rtl" className="font-persian mt-3 text-right text-lg text-foreground">
              از صفر تا صد استایل پاییزت رو از خانه شلوار بخر
            </p>
          </section>
          <KhanehShalvarGallery />
        </>
      );
    case "khaneh-mod-setareh":
      return <KhanehModGallery />;
    case "moodbean":
      return <CoffeeAssetsGallery />;
    case "random-pieces":
      return <RandomPiecesGallery />;
    case "turquoise-jewelry-set":
      return <TurquoiseJewelryGallery />;
    case "stillness-wellness-spaces":
      return <StillnessGallery />;
    case "nikmehr":
      return (
        <>
          <PageLinks />
          <section className="mt-6 border-t border-rule pt-5">
            <p className="eyebrow">Selected published content</p>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground">
              Published examples associated with the Nikmehr coordination and publishing role; not
              attributed to either page individually.
            </p>
            <PublishedExamples compact />
          </section>
        </>
      );
    default:
      return null;
  }
}
