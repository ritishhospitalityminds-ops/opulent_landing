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


public partial class Admin_HomeBanner : System.Web.UI.Page
{
    public static string uploaded_photoFile = "";
    private string connStr = System.Configuration.ConfigurationManager.ConnectionStrings["Constr_RedPine"].ToString();
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
            System.Web.UI.HtmlControls.HtmlGenericControl li = (System.Web.UI.HtmlControls.HtmlGenericControl)this.Page.Master.FindControl("liBanner");
            li.Attributes.Add("class", "treeview active");
            GetBannerDetails();
            MakeAccessible(grvBanner);
        }
    }

    protected void btnSave_Click(object sender, EventArgs e)
    {
        string bid = hdnbanid.Value;
        string banimage = flvBanner.FileName;
        string strFilename;
        string targetPath;
        DataSet ds = new DataSet();
        if (!String.IsNullOrEmpty(banimage))
        {
            if (uploaded_photoFile != "" && uploaded_photoFile != null)
            {
                flvBanner.SaveAs(Server.MapPath("~/BannerImages/" + banimage));
            }
            else
                //flvBanner.SaveAs(Server.MapPath("~/Upload/photos/" + banimage));
            strFilename = "~/BannerImages/" + uploaded_photoFile;
            flvBanner.SaveAs(Server.MapPath("~/BannerImages/" + banimage));
            targetPath = Server.MapPath("~/BannerImages/" + banimage);
        }
        else
        {
            banimage = string.Empty;
        }
        ds = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Insert_HomePageBanner", new SqlParameter("@BannerID", bid), new SqlParameter("@BannerImage", banimage), new SqlParameter("@Caption", txtCaption.Text));
        if (hdnbanid.Value != "")
            ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('Record Updated successfully');", true);
        else
            ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('Record Saved successfully');", true);
        hdnbanid.Value = "";
        imgbanner.ImageUrl = "";
        imgbanner.Visible = false;
        txtCaption.Text = "";
        GetBannerDetails();
        //MakeAccessible(grvBanner);
    }


    private void MakeAccessible(GridView grid)
    {
        if (grid.Rows.Count <= 0)
            return;
        grid.UseAccessibleHeader = true;
        grid.HeaderRow.TableSection = TableRowSection.TableHeader;
        grid.FooterRow.TableSection = TableRowSection.TableFooter;
    }


    public void GetBannerDetails()
    {
        DataSet ds = new DataSet();
        ds = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Get_BannerDetails", new SqlParameter("@BannerID", hdnbanid.Value));
        grvBanner.DataSource = ds;
        grvBanner.DataBind();
        MakeAccessible(grvBanner);
    }


    protected void grvBanner_RowEditing(object sender, GridViewEditEventArgs e)
    {
        try
        {
            this.MakeAccessible(this.grvBanner);
            int bannerID = Convert.ToInt32(grvBanner.DataKeys[e.NewEditIndex].Value);
            hdnbanid.Value = Convert.ToString(bannerID);
            EditBanner(bannerID);
        }
        catch (Exception ex)
        {
            ex.ToString();
        }
    }


    protected void grvBanner_RowDeleting(object sender, GridViewDeleteEventArgs e)
    {
        int bannerID = Convert.ToInt32(grvBanner.DataKeys[e.RowIndex].Value.ToString());
        GridViewRow gdr = (GridViewRow)grvBanner.Rows[e.RowIndex];
        SqlHelper.ExecuteNonQuery(connStr, CommandType.StoredProcedure, "sp_Delete_BannerDetails", new SqlParameter("@BannerID", bannerID));
        ScriptManager.RegisterClientScriptBlock(this, this.GetType(), "any", "alert('Banner has been deleted successfully');", true);
        hdnbanid.Value = "";
        GetBannerDetails();
        //MakeAccessible(grvBanner);
    }

    public void EditBanner(int bannerID)
    {
        try
        {
            DataSet ds = new DataSet();
            ds = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Get_BannerDetails", new SqlParameter("@BannerID", bannerID));
            hdnbanid.Value = Convert.ToString(bannerID);
            uploaded_photoFile = ds.Tables[0].Rows[0]["BannerImage"].ToString();
            txtCaption.Text = ds.Tables[0].Rows[0]["Caption"].ToString();
            if (!String.IsNullOrEmpty(uploaded_photoFile))
            {
                imgbanner.Visible = true;
                imgbanner.ImageUrl = "~/BannerImages/" + ds.Tables[0].Rows[0]["BannerImage"].ToString();
                string img = "~/BannerImages/" + ds.Tables[0].Rows[0]["BannerImage"].ToString();
            }
            else
            {
                imgbanner.Visible = false;
            }
        }
        catch (Exception ex)
        {
            ex.ToString();
        }
    }

    protected void btnCancel_Click(object sender, EventArgs e)
    {
        try
        {
            hdnbanid.Value = "";
            imgbanner.ImageUrl = "";
            txtCaption.Text = "";
            imgbanner.Visible = false;
            GetBannerDetails();
            //MakeAccessible(grvBanner);
        }
        catch (Exception ex)
        {
            ex.ToString();
        }
    }
}