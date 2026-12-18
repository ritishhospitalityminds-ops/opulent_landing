<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<?php
/*
Copyright (c) 2003-2011, CKSource - Frederico Knabben. All rights reserved.
For licensing, see LICENSE.html or http://ckeditor.com/license
*/
?>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
	<title>Sample &mdash; CKEditor</title>
	<meta http-equiv="content-type" content="text/html; charset=utf-8" />
	<link type="text/css" rel="stylesheet" href="sample.css" />
<script type="application/ld+json">
    {
    @context: "https://schema.org",
    @type: "Hotel",
    name: "Peninsula Redpine",
    url: "https://peninsularedpine.in/",
    logo: "https://peninsularedpine.in/images/logo-dark.png",
    description: "Peninsula Redpine is a luxury hotel offering world-class amenities and exceptional service located near Mumbai Airport.",
    address: {
    @type: "PostalAddress",
    streetAddress: "Peninsula Redpine, Near Airport Road Metro Station",
    addressLocality: "Andheri East",
    addressRegion: "Maharashtra",
    postalCode: "400047",
    addressCountry: "IN"
    },
    telephone: [
    "+91-22-40912345",
    "+91-22-29252601",
    "+91-22-29252602",
    "+91-22-29252603"
    ],
    image: "https://peninsularedpine.in/images/slide1.jpg",
    checkinTime: "14:00",
    checkoutTime: "12:00",
    priceRange: "$$$",
    geo: {
    @type: "GeoCoordinates",
    latitude: 19.123456,
    longitude: 72.123456
    },
    amenityFeature: [
    {
    @type: "LocationFeatureSpecification",
    name: "Free Wi-Fi",
    value: "true"
    },
    {
    @type: "LocationFeatureSpecification",
    name: "Swimming Pool",
    value: "true"
    },
    {
    @type: "LocationFeatureSpecification",
    name: "Gym",
    value: "true"
    },
    {
    @type: "LocationFeatureSpecification",
    name: "Restaurant",
    value: "true"
    },
    {
    @type: "LocationFeatureSpecification",
    name: "Conference Halls",
    value: "true"
    }
    ],
    offers: {
    @type: "Offer",
    url: "https://peninsularedpine.in/",
    priceCurrency: "INR",
    price: "",
    itemOffered: {
    @type: "Service",
    serviceType: "Accommodation"
    },
    availability: "http://schema.org/InStock",
    validFrom: "2024-10-01",
    validThrough: "2024-12-31"
    }
    }
    </script>
   <meta name="google-site-verification" content="5gssEaEsGhL7WaHq6oiwLrxTLiIGIIYV2Eveg5VU4Gg" />

<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-4JR21MM9R4"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-4JR21MM9R4');
</script>
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WXR5LSPT');</script>


  <meta property="og:title" content="Peninsula Redpine - Luxury Business Hotel in Mumbai" />						
<meta property="og:description" content="Experience the perfect blend of comfort and convenience at Peninsula Redpine, a luxury business hotel located in Mumbai. Book your stay today!" />						
<meta property="og:type" content="website" />						
<meta property="og:url" content="https://peninsularedpine.in/" />						
<meta property="og:image" content="https://peninsularedpine.in/images/featured-image.jpg" />						
<meta property="og:site_name" content="Peninsula Redpine" />					
<meta name="twitter:card" content="summary_large_image" />						
<meta name="twitter:title" content="Peninsula Redpine - Luxury Business Hotel in Mumbai" />						
<meta name="twitter:description" content="Experience the perfect blend of comfort and convenience at Peninsula Redpine, a luxury business hotel located in Mumbai. Book your stay today!" />						
<meta name="twitter:image" content="https://peninsularedpine.in/images/featured-image.jpg" />						
<meta name="twitter:url" content="https://peninsularedpine.in/" />						
<meta name="twitter:site" content="@PeninsulaRedpine" /> <!-- Replace with the actual Twitter handle -->						
   </head>
<body>
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WXR5LSPT"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>

<!-- End Google Tag Manager (noscript) -->

	<h1 class="samples">
		CKEditor &mdash; Posted Data
	</h1>
	<table border="1" cellspacing="0" id="outputSample">
		<colgroup><col width="100" /></colgroup>
		<thead>
			<tr>
				<th>Field&nbsp;Name</th>
				<th>Value</th>
			</tr>
		</thead>
<?php

if ( isset( $_POST ) )
	$postArray = &$_POST ;			// 4.1.0 or later, use $_POST
else
	$postArray = &$HTTP_POST_VARS ;	// prior to 4.1.0, use HTTP_POST_VARS

foreach ( $postArray as $sForm => $value )
{
	if ( get_magic_quotes_gpc() )
		$postedValue = htmlspecialchars( stripslashes( $value ) ) ;
	else
		$postedValue = htmlspecialchars( $value ) ;

?>
		<tr>
			<th style="vertical-align: top"><?php echo htmlspecialchars($sForm); ?></th>
			<td><pre class="samples"><?php echo $postedValue?></pre></td>
		</tr>
	<?php
}
?>
	</table>
	<div id="footer">
		<hr />
		<p>
			CKEditor - The text editor for the Internet - <a class="samples" href="http://ckeditor.com/">http://ckeditor.com</a>
		</p>
		<p id="copy">
			Copyright &copy; 2003-2011, <a class="samples" href="http://cksource.com/">CKSource</a> - Frederico Knabben. All rights reserved.
		</p>
	</div>
</body>
</html>
