<%@ Page Language="C#" AutoEventWireup="true" CodeFile="Login.aspx.cs" Inherits="Admin_Login" EnableEventValidation="false" %>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
    <meta name="description" content="" />
    <meta name="author" content="" />
    <title>Peninsula Redpine Login</title>
    <!--favicon-->
  <link rel="shortcut icon" href="../images/favicon.jpg">
  <%--  <link rel="icon" type="image/gif" href="../favicon.jpg">--%>
    <!-- Bootstrap core CSS-->
    <link href="Login/assets/css/bootstrap.min.css" rel="stylesheet" />
    <!-- animate CSS-->
    <link href="Login/assets/css/animate.css" rel="stylesheet" type="text/css" />
    <!-- Icons CSS-->
    <link href="Login/assets/css/icons.css" rel="stylesheet" type="text/css" />
    <!-- Custom Style-->
    <link href="Login/assets/css/app-style.css" rel="stylesheet" />
    <!--Validation Jquery -->
    <link href="Login/css/validationEngine.jquery.css" rel="stylesheet" type="text/css" />
    <script src="Login/js/jquery.validationEngine-en.js" type="text/javascript"></script>
    <script src="Login/js/jquery.validationEngine.js" type="text/javascript"></script>
    <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
    <script language="javascript">
        jQuery(document).ready(function () {
            // binds form submission and fields to the validation engine
            jQuery("#form1").validationEngine();
        });
        /**
        *
        * @param {jqObject} the field where the validation applies
        * @param {Array[String]} validation rules for this field
        * @param {int} rule index
        * @param {Map} form options
        * @return an error string if validation failed
        */
        function checkHELLO(field, rules, i, options) {
            if (field.val() != "HELLO") {
                // this allows to use i18 for the error msgs
                return options.allrules.validate2fields.alertText;
            }
        }
    </script>
    <script>
        function funClear() {

            document.getElementById("form1").reset();

        } 

    </script>

    <!-- End Validation Jquery -->
    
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
<body class="bg-theme bg-theme2">
    <form id="form1" runat="server">
    <!-- start loader -->
    <div id="pageloader-overlay" class="visible incoming">
        <div class="loader-wrapper-outer">
            <div class="loader-wrapper-inner">
                <div class="loader">
                </div>
            </div>
        </div>
    </div>
    <!-- end loader -->
    <!-- Start wrapper-->
    <div id="wrapper">
        <div class="card card-authentication1 mx-auto my-5 animated bounceInDown">
            <div class="user-lock rounded-top bg-dark-light">
              <a target="_blank" href="../Home">  <div class="user-lock-img">
                   <img src="logo.jpg" alt="user avatar"/>
                </div></a> 
            </div>
            <div class="card-body">
                <div class="card-content p-2">
                    <h4 class="text-center mt-5 py-2">
                        Admin Login</h4>
                    <form>
                    <div class="form-group">
                        <label for="exampleInputUsername" class="sr-only">
                            Username</label>
                        <div class="position-relative has-icon-right">
                            <asp:TextBox ID="txtUserName" CssClass="form-control input-shadow" runat="server"
                                placeholder="Enter username"></asp:TextBox>
                            <asp:RequiredFieldValidator ID="rfvAlbumName" runat="server" ControlToValidate="txtUserName"
                                ErrorMessage="Enter Username" Display="Dynamic" ForeColor="red"></asp:RequiredFieldValidator>
                            <div class="form-control-position">
                                <i class="icon-user"></i>
                            </div>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="exampleInputPassword" class="sr-only">
                            Password</label>
                        <div class="position-relative has-icon-right">
                            <asp:TextBox ID="txtPassword" runat="server" CssClass="form-control input-shadow"
                                placeholder="Enter your password" TextMode="Password"></asp:TextBox>
                            <asp:RequiredFieldValidator ID="RequiredFieldValidator1" runat="server" ControlToValidate="txtPassword"
                                ErrorMessage="Enter Username" Display="Dynamic" ForeColor="red"></asp:RequiredFieldValidator>
                            <div class="form-control-position">
                                <i class="icon-lock"></i>
                            </div>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group col-6">
                            <div style="margin-top: 15px;">
                                <asp:CheckBox runat="server" Width="20px" Height="5px" ID="chkremember" />
                                <label for="user-checkbox1">
                                    Remember me</label>
                            </div>
                        </div>
                    </div>
                    <asp:Label runat="server" ID="lblMsg" ForeColor="#ff6868"></asp:Label>
                    <asp:Button ID="btnLogin" Width="49%" runat="server" Text="LOGIN" CausesValidation="true"
                        CssClass="btn btn-light btn-block waves-effect waves-light mt-2" OnClick="btnLogin_Click" />
                    <asp:Button ID="btnCancel" Width="49%" runat="server" Text="CANCEL" CausesValidation="false"
                        CssClass="btn btn-light btn-block waves-effect waves-light mt-2" OnClientClick="javascript:funClear();" />
                    </form>
                </div>
            </div>
        </div>
        <!--Start Back To Top Button-->
        <a href="javaScript:void();" class="back-to-top"><i class="fa fa-angle-double-up"></i>
        </a>
        <!--End Back To Top Button-->
        <!--start color switcher-->
        <div class="right-sidebar">
            <div class="switcher-icon" style="padding-top: 8px; visibility:hidden;">
                <i class="zmdi zmdi-settings zmdi-hc-spin"></i>
            </div>
            <div class="right-sidebar-content">
                <p class="mb-0">
                    Gaussion Texture</p>
                <hr>
                <ul class="switcher">
                    <li id="theme1"></li>
                    <li id="theme2"></li>
                    <li id="theme3"></li>
                    <li id="theme4"></li>
                    <li id="theme5"></li>
                    <li id="theme6"></li>
                </ul>
                <p class="mb-0">
                    Gradient Background</p>
                <hr>
                <ul class="switcher">
                    <li id="theme7"></li>
                    <li id="theme8"></li>
                    <li id="theme9"></li>
                    <li id="theme10"></li>
                    <li id="theme11"></li>
                    <li id="theme12"></li>
                </ul>
            </div>
        </div>
        <!--end color cwitcher-->
    </div>
    <!--wrapper-->
    <!-- Bootstrap core JavaScript-->
    <script src="Login/assets/js/jquery.min.js"></script>
    <script src="Login/assets/js/popper.min.js"></script>
    <script src="Login/assets/js/bootstrap.min.js"></script>
    <!-- sidebar-menu js -->
    <script src="Login/assets/js/sidebar-menu.js"></script>
    <!-- Custom scripts -->
    <script src="Login/assets/js/app-script.js"></script>
    </form>
</body>
</html>
