#!/bin/bash

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "ImageMagick is not installed. Please install it first."
    echo "On Ubuntu/Debian: sudo apt-get install imagemagick"
    exit 1
fi

# Create a simple green icon with white "N"
convert -size 48x48 xc:'#4CAF50' \
        -fill white \
        -gravity center \
        -pointsize 32 \
        -font Arial-Bold \
        -draw "text 0,0 'N'" \
        icon.png

echo "Icon created successfully as icon.png" 