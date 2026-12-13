def logo_svg(size=84,bg="#0B6E6E",fg="#FFFFFF",dot="#E0911A"):
    L,s=247,105
    d=f"M0 {L}C0 {s} {s} 0 {L} 0H{1000-L}C{1000-s} 0 1000 {s} 1000 {L}V{1000-L}C1000 {1000-s} {1000-s} 1000 {1000-L} 1000H{L}C{s} 1000 0 {1000-s} 0 {1000-L}Z"
    bgp=f'<path d="{d}" fill="{bg}"/>' if bg else ''
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 1000 1000">{bgp}<path d="M330 270V730M330 500L690 300M330 500L690 730" stroke="{fg}" stroke-width="85" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="690" cy="300" r="75" fill="{dot}"/></svg>')
