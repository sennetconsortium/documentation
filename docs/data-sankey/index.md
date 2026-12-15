---
layout: custom
title: SenNet Data Sankey
htmlClassName: layout--wide
containerClassName: ' c-container--noSideBar'
navigationHeader: 'empty.html'
headerTags: |
  <link rel="stylesheet" href="./xac-sankey.css">
  <script type="importmap">
    {
      "imports": {
        "lz-string": "https://esm.sh/lz-string@1.5.0"
      }
    }
  </script>
  <script type="module" src="https://rawcdn.githack.com/x-atlas-consortia/data-sankey/1.2.0/src/lib/js/ConsortiaSankey.js"></script>
  <script type="module" src="./xac-sankey.js"></script>
---

<div class="c-sankey" id="js-sankey"></div>