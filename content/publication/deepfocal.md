---
date: 2015-06-28

title: "DeepFocal: A Method for Direct Focal Length Estimation"
authors: "Scott Workman, Connor Greenwell, Menghua Zhai, Ryan Baltenberger, Nathan Jacobs"

venue: "International Conference on Image Processing (ICIP)"
venue_short: "ICIP"

downloads:
    pdf: "http://cs.engr.uky.edu/~scott/resources/deepfocal.pdf"
---

{{< figure 
  src="/img/deepfocal/cartoon.png" 
>}}

## Abstract

Estimating the focal length of an image is an important preprocessing step for
many applications. Despite this, existing methods for single-view focal length
estimation are limited in that they require particular geometric calibration
objects, such as orthogonal vanishing points, co-planar circles, or a
calibration grid, to occur in the field of view. In this work, we explore the
application of a deep convolutional neural network, trained on natural images
obtained from Internet photo collections, to directly estimate the focal length
using only raw pixel intensities as input features. We present quantitative
results that demonstrate the ability of our technique to estimate the focal
length with comparisons against several baseline methods, including an
automatic method which uses orthogonal vanishing points.

## Paper Download 

{{< figure 
  src="/img/deepfocal/workman2015deepfocal.png" 
  type="full"
  link="http://cs.engr.uky.edu/~scott/resources/deepfocal.pdf"
>}}

## Bibtex

    @inproceedings{workman2015deepfocal,
      author = {Scott Workman and Connor Greenwell and Menghua Zhai and Ryan
        Baltenberger and Nathan Jacobs},
      title = {{DeepFocal: A Method for Direct Focal Length Estimation}},
      year = 2015,
      booktitle = {{International Conference on Image Processing}},
      keywords = {conference}
    }
