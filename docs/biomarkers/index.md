---
layout: default
---

# Biomarkers

Interactive graph visualization of [senescence
biomarkers](graphviz.html?sheet=1ScnrvcwUpwN_ikklZnd8HSqvgm4GRRTCVxbkyU_j2iw){:target="_blank"}.
This network representation of the supplemental data shows each organ node as a text string, each colored node as a
biomarker (with hover revealing the human gene symbol), node colors representing the hallmarks according to the legend, node sizes
representing the number of supporting papers in PubMed (with clicking on each node automatically revealing the papers in
PubMed search), and node edges showing in which organ(s) each biomarker is represented (with green edges from mouse
only, pink edges from human only, and gray edges for both). The interactive website has pan, zoom, individual draggable
organs and nodes, and clicking on nodes searches in PubMed, built in Javascript utilizing the Data Driven Documents (
D3.org) libraries reading directly from the Google Sheet containing the [supplemental
data](https://docs.google.com/spreadsheets/d/1ScnrvcwUpwN_ikklZnd8HSqvgm4GRRTCVxbkyU_j2iw/edit#gid=0).

The supplementary data available on this site underpins the research and findings in this [Nature](https://www.nature.com/articles/s41580-024-00738-8.epdf?sharing_token=IZBeeKH1dVVzWd2nTQMTBdRgN0jAjWel9jnR3ZoTv0O7l57xhKuof2pX18OQXvI9DP2uGh29t_Cr-CQdfzg56n4kMucAsYLMPM4LF4EvGnPyiB-8TBfLyDHASJ0Eje-AeLl63DfJGxG4mQmr0ZH93fqAmUO06ECkDSDIWSZIjEA%3D) publication.

![Legend](../imgs/legend.png)

This SenNet biomarkers data was integrated with a distinct Common Fund Data Ecosystem effort, the [Biomarkers Knowledge Base](https://biomarkerkb.org/). In the paper titled: [BiomarkerKB: An Integrated Knowledgebase Supporting Biomarker-Centric Exploration of Biomedical Data](https://doi.org/10.1016/j.patter.2026.101636), we describe the development of BiomarkerKB, designed to harmonize and integrate biomarker information under a standardized data model. The model captures both core fields (biomarker entity, disease/condition, and exposure agent) and contextual metadata (specimen, biomarker role, evidence, and provenance).