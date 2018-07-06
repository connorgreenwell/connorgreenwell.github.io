---
date: 2016-06-28

title: "A Fast Method for Estimating Transient Scene Attributes"
authors: "Ryan Baltenberger, Menghua Zhai, Connor Greenwell, Scott Workman, Nathan Jacobs"

venue: "IEEE Winter Conference on Applications of Computer Vision (WACV)"
venue_short: "WACV"

downloads:
  pdf: "http://cs.uky.edu/~jacobs/papers/baltenberger2016transient.pdf"

---

{{< figure 
  src="/img/deeptransient/splice.png" 
  type="full"
>}}

## Abstract

We propose to use deep convolutional neural networks to estimate the transient
attributes of a scene from a single image. Transient scene attributes describe
both the objective conditions, such as the weather, time of day, and the
season, and subjective properties of a scene, such as whether or not the scene
seems busy. Recently, convolutional neural networks have been used to achieve
state-of-the-art results for many vision problems, from object detection to
scene classification, but have not previously been used for estimating
transient attributes. We compare several methods for adapting an existing
network architecture and present state-of-the-art results on two benchmark
datasets. Our method is more accurate and significantly faster than all
previous methods, enabling real-world applications.

## Paper Download 

{{< figure 
  src="/img/deeptransient/baltenberger2016transient.png" 
  type="full"
  link="http://cs.uky.edu/~jacobs/papers/baltenberger2016transient.pdf"
>}}

## Bibtex

    @inproceedings{baltenberger2016deeptransient,
      author = {Ryan Baltenberger and Menghua Zhai and Connor Greenwell
        and Scott Workman and Nathan Jacobs},
      title = {{A Fast Method for Estimating Transient Scene Attributes}},
      year = 2016,
      booktitle = {{IEEE Winter Conference on Applications of Computer Vision (WACV)}},
      keywords = {conference}
    }
