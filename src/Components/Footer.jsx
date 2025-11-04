import React from 'react'
import { Facebook, Twitter, Instagram } from '@mui/icons-material';
import { Box, Container, Grid, IconButton, Link, Typography } from '@mui/material'; 


function Footer() {
    const FooterData = [
        {
            title: "Home",
            links: ["Become Affiliate", "Go Unlimited", "Services"]
        },
        {
            title: "Products",
            links: ["Design Systems", "Themes & Templates", "Mockups", "Presentations", "Wireframes Kits", "UI Kits"]
        },
        {
            title: "Legals",
            links: ["License","Refund Policy","About Us", "Contacts"]
        },
        {
            title: "Blog",
            links: ["License", "Refund Policy", "About Us", "Contacts"]
        }
    ];
const SocialIcons = [
    {icon: <Facebook/>, href: "#"},
    {icon: <Twitter/>, href: "#"},
    {icon: <Instagram/>, href: "#"},
]
  return (
    <Box sx={{bgcolor:"black", color:"#fff", py:6}}>
        <Container maxWidth="lg">
            <Grid container spacing={4}>
                <Grid item xs={12} md={3} >
                <Typography>
                    <img src="/footerlogo.png" alt="" />
                </Typography>
            </Grid>

            {
                FooterData.map((section, index) => (
                    <Grid item xs={12} md={3} key={index}>
                        <Typography>
                            {section.title}
                        </Typography>
                        {section.links.map((link, linkIndex) => (
                            <Box key={linkIndex}>
                                <Link href="#" underline="none" color="inherit" dixplay="block" sx={{my:0.5}}>
                                    {link}
                                </Link>
                            </Box>
                        ))}
                    </Grid>
                ))
            }
            </Grid>

<hr className='mt-10 mb-2 text-[#C4C4C4]' />
            <Box  display="flex" justifyContent="center" >
                {
                    SocialIcons.map((social, index) => (
                        <IconButton key={index} href={social.href} color="inherit">
                            {social.icon}
                        </IconButton>
                    ))
                }
            </Box>

            <Box mt={4} textAlign="center">
                <Typography >&copy; {new Date().getFullYear()} Your Company. All rights reserved.

                </Typography>
                
            </Box>

        </Container>
    </Box>
  )
}

export default Footer