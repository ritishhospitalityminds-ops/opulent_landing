using System.Web.UI;
using System.Web.UI.WebControls;

public class Common
{
    public string GetContentType(string fileExtension)
    {
        if (string.IsNullOrEmpty(fileExtension))
            return string.Empty;
        string str = string.Empty;
        switch (fileExtension)
        {
            case ".htm":
            case ".html":
                str = "text/HTML";
                break;
            case ".txt":
                str = "text/plain";
                break;
            case ".doc":
            case ".rtf":
            case ".docx":
                str = "Application/msword";
                break;
            case ".xls":
            case ".xlsx":
                str = "Application/x-msexcel";
                break;
            case ".jpg":
            case ".jpeg":
                str = "image/jpeg";
                break;
            case ".gif":
                str = "image/GIF";
                break;
            case ".pdf":
                str = "application/pdf";
                break;
        }
        return str;
    }

    public void ClearControls(Control c)
    {
        foreach (Control control in c.Controls)
        {
            if (control.GetType() == typeof(TextBox))
                ((TextBox)control).Text = "";
            if (control.GetType() == typeof(DropDownList))
                ((ListControl)control).SelectedIndex = 0;
            if (control.GetType() == typeof(HiddenField))
                ((HiddenField)control).Value = "";
            if (control.GetType() == typeof(CheckBox))
                ((CheckBox)control).Checked = false;
            if (control.GetType() == typeof(CheckBoxList))
                ((ListControl)control).SelectedIndex = 0;
            if (control.HasControls())
                this.ClearControls(control);
        }
    }
}
