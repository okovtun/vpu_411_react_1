function Footer()
{
    return(
        <footer style={{backgroundColor:"#282C34", color:"white", padding:"10px", fontSize:"24px"}}>
            <p>Copyright &copy; {new Date().getFullYear()}</p>
        </footer>
    )
}
export default Footer;