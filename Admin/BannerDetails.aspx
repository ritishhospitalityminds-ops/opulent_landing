<%@ Page Title="" Language="C#" MasterPageFile="admin.master" AutoEventWireup="true"
    CodeFile="BannerDetails.aspx.cs" Inherits="Admin_HomeBanner" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="Server">
    <script type="text/javascript" src="ckeditor/ckeditor.js"> </script>
    <link href="css/main.css" rel="stylesheet" type="text/css" />
    <script src="js/jquery.min.js" type="text/javascript"></script>
    <script src="js/jquery-ui.min.js" type="text/javascript"></script>
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="Server">
    <!-- Content Wrapper. Contains page content -->
    <div class="content-wrapper">
        <!-- Content Header (Page header) -->
<%--        <section class="content-header">
      <h1>
        Home Banners
      </h1>
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#"><i class="fa fa-dashboard"></i>Admin</a></li>
        <li class="breadcrumb-item active">Main Banner</li>
      </ol>
    </section>--%>
        <!-- Main content -->
        <section class="content">     
     <!-- Basic Forms -->
      <div class="box box-solid bg-dark">
        <div class="box-header with-border">
                <h3 class="box-title">Banner</h3>

          <div class="box-tools pull-right">
             <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#"><i class="fa fa-dashboard"></i>Admin</a></li>
        <li class="breadcrumb-item active">Main Banners</li>
      </ol>
          </div>
        </div>

        <div class="box-body">
          <div class="row">
          <div class="col-12">
          <div class="form-group row">
				  <label for="example-text-input" class="col-sm-2 col-form-label">Banner Caption</label>
				  <div class="col-sm-10">
                   <asp:TextBox ID="txtCaption" placeholder="Enter Caption" CssClass="form-control"
                        runat="server"></asp:TextBox>
               <asp:RequiredFieldValidator ID="val1" runat="server" ControlToValidate="txtCaption" ErrorMessage="Please Enter Caption"></asp:RequiredFieldValidator>
				  </div>
				</div>


                <div class="form-group row">
				  <label for="example-text-input" class="col-sm-2 col-form-label">Banner Image</label>
				  <div class="col-sm-10">
                 <asp:FileUpload ID="flvBanner" CssClass="file-upload"  runat="server" />&nbsp;&nbsp;&nbsp;
                 <asp:Image ID="imgbanner" Width="40" Height="33" runat="server" Visible="false" /> <span style="float:right; margin-top:6px;">(Size 1900 × 507 Pixels)</span>
				  </div>
				</div>
                       <div style ="text-align:center;" >
                       <asp:Button ID="btnSave" class="pull-center btn btn-blue" runat="server" Text="Submit" 
                     CausesValidation="true"  onclick="btnSave_Click" />&nbsp;  &nbsp; 
                     <asp:Button ID="btnCancel" class="pull-center btn btn-blue" OnClick="btnCancel_Click" runat="server" Text="Cancel" />                   
					</div>
            </div>

            <!-- /.col -->
          </div>
          <!-- /.row -->
        </div>
        <!-- /.box-body -->
      </div>
      <!-- /.box -->
      
    </section>
        <!-- /.content -->
        <!-- Main content -->
          <section class="content">
      <div class="row">
        <div class="col-12">
         <div class="box">
            <div class="box-header with-border">
              <h3 class="box-title">Banner Details</h3>
            </div>
            <!-- /.box-header -->
            <div class="box-body">
				<div>
                 <div class="dataTables_wrapper" style="margin-top:40px;">
            <div class="">
                
            </div>
              <asp:GridView ID="grvBanner" runat="server" CssClass="display dTable tbl_style2"
                DataKeyNames="BannerID" AutoGenerateColumns="false" onrowdeleting="grvBanner_RowDeleting" 
                    onrowediting="grvBanner_RowEditing">
                <Columns>
                    <asp:TemplateField HeaderText="Sr.No">
                        <ItemTemplate>
                            <%#Container.DataItemIndex +1 %>
                        </ItemTemplate>
                    </asp:TemplateField>
                     <asp:TemplateField HeaderText="Banner Image">
                        <ItemTemplate>
                            <asp:Image ID="img" style="border: 2px solid grey; border-radius: 5px;" width="60" Height="40" runat="server" ImageUrl='<%# Eval("BannerImage","../BannerImages/{0}") %>'  />
                        </ItemTemplate>
                    </asp:TemplateField>  
                     <asp:TemplateField HeaderText="Banner Caption">
                        <ItemTemplate>
                            <asp:Label ID="lblName" runat="server" Text='<%#DataBinder.Eval(Container.DataItem,"Caption") %>'></asp:Label>
                        </ItemTemplate>
                    </asp:TemplateField>  
                    <asp:TemplateField>
                        <ItemTemplate>
                            <asp:LinkButton ID="lnkbtnEdit" runat="server" CommandName="Edit" CausesValidation="false">Edit</asp:LinkButton>
                        </ItemTemplate>
                    </asp:TemplateField>
                    <asp:TemplateField>
                        <ItemTemplate>
                            <asp:LinkButton ID="lnkDelete" runat="server" CausesValidation="false" CommandName="Delete"
                                OnClientClick="if (!confirm('Are you sure you want delete?')) return false;">Delete</asp:LinkButton>
                        </ItemTemplate>
                    </asp:TemplateField>
                </Columns>
                <EmptyDataTemplate>
                    <img src="images/cancel.png" width="20px" height="20px" style="vertical-align:bottom;" />&nbsp;
                    No Data Found
                </EmptyDataTemplate>
            </asp:GridView>
            <asp:HiddenField ID="hdnbanid" runat="server" />
        </div>
				</div>
            </div>
            <!-- /.box-body -->
          </div>
          <!-- /.box -->  
			
        </div>
        <!-- /.col -->
      </div>
    </section>
   
        <!-- /.content -->
    </div>
    <!-- /.content-wrapper -->
    <script type="text/javascript" src="js/plugins/forms/jquery.cleditor.js"></script>
    <script type="text/javascript" src="js/plugins/forms/jquery.validationEngine.js"></script>
    <script type="text/javascript" src="js/plugins/forms/jquery.tagsinput.min.js"></script>
    <script type="text/javascript" src="js/plugins/forms/autogrowtextarea.js"></script>
    <script type="text/javascript" src="js/plugins/forms/jquery.maskedinput.min.js"></script>
    <script type="text/javascript" src="js/plugins/forms/jquery.dualListBox.js"></script>
    <script type="text/javascript" src="js/plugins/forms/jquery.inputlimiter.min.js"></script>
    <script type="text/javascript" src="js/plugins/forms/chosen.jquery.min.js"></script>
    <script type="text/javascript" src="js/plugins/wizard/jquery.form.wizard.js"></script>
    <script type="text/javascript" src="js/plugins/uploader/jquery.plupload.queue.js"></script>
    <script type="text/javascript" src="js/plugins/tables/datatable.js"></script>
    <script type="text/javascript" src="js/plugins/tables/tablesort.min.js"></script>
    <script type="text/javascript" src="js/plugins/tables/resizable.min.js"></script>
    <script type="text/javascript" src="js/plugins/ui/jquery.collapsible.min.js"></script>
    <script type="text/javascript" src="js/plugins/ui/jquery.sourcerer.js"></script>
    <script type="text/javascript" src="js/custom.js"></script>
</asp:Content>
