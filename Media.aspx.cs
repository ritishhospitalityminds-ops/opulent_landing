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

public partial class Media : System.Web.UI.Page
{
    private string connStr = System.Configuration.ConfigurationManager.ConnectionStrings["Constr_RedPine"].ToString();
    protected void Page_Load(object sender, EventArgs e)
    {
        if (!IsPostBack)
        {
            GetImageDetails();
            
        }
    }


    public void GetImageDetails()
    {
        DataSet dsBanner = new DataSet();
        dsBanner = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Get_BannerDetails", new SqlParameter("@BannerID", ""));
        if (dsBanner.Tables[0].Rows.Count > 0)
        {
            divbanner.Style["background-image"] = Page.ResolveUrl("~/BannerImages/" + dsBanner.Tables[0].Rows[0]["BannerImage"].ToString());
        }


        DataSet dsRight = new DataSet();
        dsRight = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Get_RightSideImageDetails", new SqlParameter("@BannerID", ""));
        if (dsRight.Tables[0].Rows.Count > 0)
        {
            RightImage.ImageUrl = "BannerImages/" + dsRight.Tables[0].Rows[0]["BannerImage"].ToString();
        }


        DataSet dsLeft = new DataSet();
        dsLeft = SqlHelper.ExecuteDataset(connStr, CommandType.StoredProcedure, "sp_Get_LeftSideImageDetails", new SqlParameter("@BannerID", ""));
        if (dsLeft.Tables[0].Rows.Count > 0)
        {

            LeftImage.ImageUrl = "BannerImages/" + dsLeft.Tables[0].Rows[0]["BannerImage"].ToString();
        }

    }
}