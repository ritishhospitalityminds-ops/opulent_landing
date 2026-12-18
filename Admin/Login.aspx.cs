#region NameSpaces
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.IO;
using System.Data;
using System.Configuration;
using System.Data.SqlClient;
#endregion

public partial class Admin_Login : System.Web.UI.Page
{
    string conStr = System.Configuration.ConfigurationManager.ConnectionStrings["Constr_RedPine"].ToString();
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
            if (Request.QueryString["action"] != null)
            {
                Session["Admin"] = null;
                Session["Name"] = null;
                Session["RoleName"] = null;
                Session["LoginType"] = null; ;
            }

            if (Request.Cookies["userid"] != null)
                txtUserName.Text = Request.Cookies["userid"].Value;

            if (Request.Cookies["pwd"] != null)

                txtPassword.Attributes.Add("value", Request.Cookies["pwd"].Value);
            if (Request.Cookies["userid"] != null && Request.Cookies["pwd"] != null)
                chkremember.Checked = true;
        }
    }

    protected void btnLogin_Click(object sender, EventArgs e)
    {
        string username = txtUserName.Text;
        string password = txtPassword.Text;
        DataSet admin = SqlHelper.ExecuteDataset(conStr , CommandType.StoredProcedure, "sp_Get_AdminLogin" ,
           new SqlParameter("@UserName", username), new SqlParameter("@Password", password));
        if (admin.Tables[0].Rows.Count > 0)
        {
            if (chkremember.Checked == true)
            {
                Response.Cookies["userid"].Value = txtUserName.Text;
                Response.Cookies["pwd"].Value = txtPassword.Text;
                Response.Cookies["userid"].Expires = DateTime.Now.AddDays(15);
                Response.Cookies["pwd"].Expires = DateTime.Now.AddDays(15);
            }
            else
            {
                Response.Cookies["userid"].Expires = DateTime.Now.AddDays(-1);
                Response.Cookies["pwd"].Expires = DateTime.Now.AddDays(-1);
            }

            this.Session["Admin"] = (object)admin.Tables[0].Rows[0]["AdminId"].ToString();
            this.Response.Redirect("BannerDetails.aspx");
        }
        else
        {
            this.Session["Admin"] = (object)null;
            lblMsg.Text = "Incorrect username or Password";
        }
    }

}