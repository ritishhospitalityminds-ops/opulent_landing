using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Data;
using System.Data.SqlClient;
using System.Configuration;
using System.IO;

public partial class Admin_change_password : System.Web.UI.Page
{
    string conStr = ConfigurationManager.ConnectionStrings["Constr_RedPine"].ConnectionString;
    protected void Page_Load(object sender, EventArgs e)
    {

    }
    protected void btnsave_Click(object sender, EventArgs e)
    {
        DataSet ds = new DataSet();
        ds = SqlHelper.ExecuteDataset(ConfigurationManager.ConnectionStrings["Constr_RedPine"].ToString(), CommandType.StoredProcedure, "sp_ChangePassword", new SqlParameter("@intType", 1));
        string pass= ds.Tables[0].Rows[0]["password"].ToString();
        if(txtCurrentPassword.Text==pass)
        {
            if (txtNewpassword.Text == txtConfirmPassword.Text)
            {
                ds = SqlHelper.ExecuteDataset(ConfigurationManager.ConnectionStrings["Constr_RedPine"].ToString(), CommandType.StoredProcedure, "sp_ChangePassword", new SqlParameter("@intType", 2), new SqlParameter("@Password", txtConfirmPassword.Text));
                ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('Password Changed Successfully.');", true);
            }
            else
            {
                ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('New Password Does Not Match');", true);
            }
        }
        else
        {
            ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('Old Password Does Not Match');", true);
        }
    }
    protected void btncancel_Click(object sender, EventArgs e)
    {
        txtConfirmPassword.Text = "";
        txtCurrentPassword.Text = ""; 
        txtNewpassword.Text = "";
        
    }
}