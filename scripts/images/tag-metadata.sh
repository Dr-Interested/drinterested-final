#!/usr/bin/env bash
# Writes Dr. Interested copyright, credit and licensing metadata (EXIF, IPTC and XMP) into the
# images the organization owns: event photos, our graphics, merch, certificates and brand files.
# Member headshots, stock blog covers, partner logos and documents from officials are NOT
# tagged, because we don't hold their copyright.
# Google Images reads these fields (Creator, Credit Line, Copyright Notice, Web Statement of
# Rights, Licensor URL) to show "Licensable" and credit details.
# Needs exiftool (apt-get install libimage-exiftool-perl). Run from the repo root:
#   bash scripts/images/tag-metadata.sh            tag everything in the list
#   bash scripts/images/tag-metadata.sh --list     print the files it would tag
set -euo pipefail
cd "$(dirname "$0")/../../public"

ORG="Dr. Interested"
SITE="https://www.drinterested.org"
LICENSE_PAGE="$SITE/image-licensing"
EMAIL="admin@drinterested.org"
COPYRIGHT="© Dr. Interested ($SITE). All rights reserved. Commercial use requires a paid licence: email $EMAIL. Other use, including news and non commercial use, must credit Dr. Interested and link to $SITE."
TERMS="Commercial use (advertising, products, paid or sponsored content, resale, AI training datasets) requires written permission and a paid licence from Dr. Interested. Email $EMAIL before use. Any other use, including news reporting, commentary, education and non commercial use, is allowed only with visible credit to \"Dr. Interested\" and a link to $SITE. Full terms: $LICENSE_PAGE"
CREDIT="Dr. Interested (drinterested.org)"

own_files() {
  # Folders that are entirely ours.
  find media medexplore-2026/gallery policy/pages Logos Watermarks -type f \
    \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' \) 2>/dev/null
  # Individual files that are ours.
  local f
  for f in \
    brand/icon.png brand/logo-stacked.png brand/logo-wordmark.png \
    medexplore-2026/MedExplore2026.png medexplore-2026/medexplore-2026-og.jpg \
    medx.png medx/dr-interested-logo.png medx/medx-header-sponsors.png medx/medx-logo-standalone.png \
    psychimg1.JPG psychimage2.JPG psychimage3.JPG psychimage4.JPG psychimage5.JPG psychimage6.JPG \
    psychimage7.JPG psychimage8.png psychimage9.jpeg psych-conference.png \
    "Beyond the White Coat.png" "Code Blue Planet.png" "Disease Discovery Day.png" \
    FutureDoctorsForum.png "Power of opportunity.png" PowerOfOppertinuty.jpg RCPRecap.png \
    TKASZ_Banner.png "The Race to Fight Cancer Documentary.png" biomedpodcast.png hbbpodcast.png \
    cards.png cardsfordoctors.png certificate-rpc.png certificate-webinar.png partcert.png webinar-cert.png \
    diseasedisccert.png diseasedisccert2.png diseasediscnew.png chessdrint.png club-ambassador.png \
    collaboration.png competition.png exec-apps-june2025.png ex3-logo.png \
    drintthumbnaildemistifiyingreasearch.png drintthumbnailmedearly-majors.png \
    drintthumbnailpathwaystomed.png drintthumbnailpolicy.png drintthumbnailpremedcomps.png \
    impact-report-2026-cover.jpg impact-report-2026-media-features.jpg importanceofmed.png \
    media-event.png mindsproject.png office-hours.png research.png research-proposal.png \
    unesco-webinar.png webinarrecap.jpg websitebanner.jpg oped-ai-adil.png og-2026.jpg \
    hoodie.jpg mug.jpg sticker.jpg tshirt.jpg logo.png circle-logo.png \
    android-chrome-192x192.png android-chrome-512x512.png apple-touch-icon.png \
    favicon-16x16.png favicon-32x32.png
  do [[ -f "$f" ]] && echo "$f"; done
}

if [[ "${1:-}" == "--list" ]]; then own_files; exit 0; fi

own_files | tr '\n' '\0' | xargs -0 exiftool -q -q -overwrite_original -m -charset iptc=UTF8 -codedcharacterset=utf8 \
  -EXIF:Artist="$ORG" -EXIF:Copyright="$COPYRIGHT" \
  -IPTC:By-line="$ORG" -IPTC:CopyrightNotice="$COPYRIGHT" -IPTC:Credit="$CREDIT" -IPTC:Source="$SITE" \
  -XMP-dc:Creator="$ORG" -XMP-dc:Rights="$COPYRIGHT" -XMP-dc:Publisher="$ORG" \
  -XMP-photoshop:Credit="$CREDIT" -XMP-photoshop:Source="$SITE" \
  -XMP-xmpRights:Marked=True -XMP-xmpRights:WebStatement="$LICENSE_PAGE" -XMP-xmpRights:UsageTerms="$TERMS" \
  -XMP-xmpRights:Owner="$ORG" \
  -XMP-iptcCore:CreatorWorkEmail="$EMAIL" -XMP-iptcCore:CreatorWorkURL="$SITE" \
  -XMP-plus:CopyrightOwnerName="$ORG" -XMP-plus:CopyrightOwnerID="$SITE" \
  -XMP-plus:LicensorName="$ORG" -XMP-plus:LicensorEmail="$EMAIL" -XMP-plus:LicensorURL="$LICENSE_PAGE" \
  -XMP-plus:CopyrightStatus="Protected"
echo "Tagged $(own_files | wc -l) images."
