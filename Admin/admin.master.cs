using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Data;

public partial class admin_admin : System.Web.UI.MasterPage
{
   
    protected void Page_Load(object sender, EventArgs e)
    {
        if (Session["Admin"] != null)
        {
            lblRoleName.Text = "Welcome Admin!!  ";
            
        }
        else
        {
            Session["Admin"] = null;
            Session.Abandon();
            Session.Contents.RemoveAll();
            Response.Redirect("~/Admin/Login.aspx");
        }
    }


    

    protected void lnkLogout_Click(object sender, EventArgs e)
    {
        //Session.Abandon();
        Session["Admin"] = null;
        Session["Name"] = null;
        Session["RoleName"] = null;
        Session["LoginType"] = null; ;
        Response.Redirect("Login.aspx", false);
    }
}
