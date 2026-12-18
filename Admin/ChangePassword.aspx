<%@ Page Title="" Language="C#" MasterPageFile="admin.master" AutoEventWireup="true" CodeFile="ChangePassword.aspx.cs" Inherits="Admin_change_password" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" Runat="Server">
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" Runat="Server">
<div class="content-wrapper">
        <!-- Content Header (Page header) -->
<%--        <section class="content-header">
      <h1>
        Change Password
      </h1>
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#"><i class="fa fa-dashboard"></i>Admin</a></li>
        <li class="breadcrumb-item active">Password Modify</li>
      </ol>
    </section>--%>
        <!-- Main content -->
        <section class="content">     
     <!-- Basic Forms -->

      <div class="box box-solid bg-dark">
        <div class="box-header with-border">
                <h3 class="box-title"> Change Password</h3>

          <div class="box-tools pull-right">
             <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="#"><i class="fa fa-dashboard"></i>Admin</a></li>
        <li class="breadcrumb-item active">Password Modify</li>
      </ol>
          </div>
        </div>
        <!-- /.box-header -->


        <div class="box-body">
          <div class="row">
            <div class="col-12">

				<div class="form-group row">
				  <label for="example-search-input" class="col-sm-2 col-form-label">Current Password</label>
				  <div class="col-sm-10">
                  <asp:TextBox ID="txtCurrentPassword"  TextMode="Password" runat="server"  CssClass="form-control"></asp:TextBox>
				  </div>
				</div>

                <div class="form-group row">
				  <label for="example-search-input" class="col-sm-2 col-form-label">New Password</label>
				  <div class="col-sm-10">
                    <asp:TextBox ID="txtNewpassword" TextMode="Password" runat="server" CssClass="form-control"></asp:TextBox>
				  </div>
				</div>

                <div class="form-group row">
				  <label for="example-search-input" class="col-sm-2 col-form-label">Confirm Password</label>
				  <div class="col-sm-10">
                    <asp:TextBox ID="txtConfirmPassword" TextMode="Password" runat="server" CssClass="form-control"></asp:TextBox>
				  </div>
				</div>
                
                 <div style ="text-align:center;">
                 <asp:Button ID="btnsave" class="pull-center btn btn-blue" runat="server" Text="Submit" 
                  CausesValidation="true"  OnClick="btnsave_Click" OnClientClick="return CheckBlamk()" />&nbsp;  &nbsp; 
                  <asp:Button ID="btncancel" CausesValidation="false" CssClass="pull-center btn btn-blue" runat="server" Text="Cancel" OnClick="btncancel_Click" />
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
    </div>
</asp:Content>

