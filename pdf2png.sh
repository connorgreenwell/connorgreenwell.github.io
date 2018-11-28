#!/bin/bash

# ARGUMENTS
# $1 - PDF to convert

# Convert PDF to PNGs (one image per page)
echo "Converting pdf to pages..."
convert \
  -density 200 \
  -colorspace CMYK \
  $1 \
  -colorspace RGB \
  ${1%.pdf}_%03d.png

# Add shadow
echo "Adding drop shadow..."
for i in ${1%.pdf}_*.png; do
  echo $i
  convert $i \
    \( \
      +clone \
      -background black \
      -shadow 75x50+10+20% \
    \) \
    +swap \
    -background white \
    -layers merge \
    ${i%png}shadow.png
done

# Mount into one image one after the other
echo "Forming montage..."
montage \
  -tile 6x \
  -geometry '200' \
  ${1%.pdf}*.shadow.png ${1%pdf}png

# Remove temporary unnecessary PNG files
echo "Clean up..."
rm -f ${1/.pdf/}*.shadow.png ${1%.pdf}_*.png 

echo "Done!"
