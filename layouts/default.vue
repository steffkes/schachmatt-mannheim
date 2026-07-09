<template>
  <div class="modal" :class="{ 'is-active': activeModal }">
    <div class="modal-background"></div>
    <div class="modal-content">
      <p class="image">
        <img src="/qr-code.svg" />
      </p>
    </div>
    <button
      class="modal-close is-large"
      aria-label="close"
      @click="activeModal = false"
    ></button>
  </div>

  <section
    class="section"
    style="
      min-height: 75vh;
      background-image: url(/images/hero.jpg);
      background-size: cover;
      background-position: 30% 70%;
      position: relative;
    "
  >
    <div class="container is-max-desktop has-text-right has-text-left-mobile">
      <a href="/"
        ><img src="/schachmatt-mannheim.svg" style="width: 150px"
      /></a>
    </div>

    <p
      style="position: absolute; right: 5px; bottom: -20px"
      class="has-text-grey-lighter is-size-7 has-text-right"
    >
      Danke an <a href="//gloram.com" style="color: inherit">Gloram</a> für das
      Bild!
    </p>
  </section>

  <a
    class="is-hidden-desktop"
    @click="activeModal = true"
    style="position: fixed; right: 0px; bottom: 0px"
    ><img src="/qr-code.svg" style="opacity: 0.1; height: 20px; margin: 10px"
  /></a>

  <slot />

  <section class="section py-0">
    <div class="container is-max-desktop">
      <p class="has-text-right">
        <a href="/impressum" class="has-text-grey-light">Impressum</a>
      </p>
    </div>
  </section>

  <CompetitionsFooter :event="event"></CompetitionsFooter>
</template>

<style>
@import url("bulma");

.fixed {
  background-attachment: fixed;
}

@supports (-webkit-touch-callout: inherit) {
  .fixed {
    background-attachment: scroll;
  }
}
</style>

<script setup>
const { event, formattedDate } = await useEvent();

const activeModal = ref(false);

const activeNavbar = ref(false);
const toggleNavbar = () => (activeNavbar.value = !activeNavbar.value);

useSeoMeta({
  ogImage: "/og.jpg",
});

useHead({
  titleTemplate: (pageTitle) =>
    [pageTitle, event.name].filter(Boolean).join(" | "),
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  charset: "utf-8",
  meta: [
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "apple-mobile-web-app-title", content: event.name },
  ],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify(event),
    },
    {
      src: "/pl/script.js",
      "data-api": "/pl/event",
      "data-domain": "schachmatt-ulm.de",
      defer: true,
    },
  ],
  link: [
    {
      rel: "icon",
      type: "image/png",
      href: "/favicon-96x96.png",
      sizes: "96x96",
    },
    {
      rel: "icon",
      type: "image/svg+xml",
      href: "/favicon.svg",
    },
    {
      rel: "shortcut icon",
      href: "/favicon.ico",
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      href: "/apple-touch-icon.png",
    },
    {
      rel: "manifest",
      href: "/site.webmanifest",
    },
  ],
});
</script>
