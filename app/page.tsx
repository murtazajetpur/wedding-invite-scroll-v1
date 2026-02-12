import { HeroSequenceCanvas } from "@/components/HeroSequenceCanvas";
import { InvitationContent } from "@/components/InvitationContent";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen">
      <Navbar />

      {/* 
        Hero Sequence:
        This component handles its own height (1400vh) and sticking behavior.
        It transitions out (opacity 0) at the end of its scroll.
      */}
      <HeroSequenceCanvas />

      {/* 
        Invitation Content:
        This comes naturally after the hero placeholder in the document flow.
        However, since HeroSequenceCanvas is 1400vh tall, this content 
        will appear after 1400vh of scrolling.
        
        The Transition requirement says: "InvitationContent fades in".
        We can achieve a smooth transition by having the content overlap slightly 
        or just start appearing as the previous one fades.
        
        Since HeroSequenceCanvas has a sticky inner container that fades out, 
        the user is technically still scrubbing through the 1400vh div.
        
        To make InvitationContent appear *smoothly* after the visual fade out:
        We might need to visually pull it up or just let it flow.
        Given the simple requirement "Normal scrolling sections", flow is safest.
        
        However, to ensure no gap of black nothingness if the canvas fades out at 0.9 
        and the div ends at 1.0 (last 10% is black), we might want to 
        add a negative margin to InvitationContent or just accept the fade to black then content.
        
        "Transition must feel like the invitation opens"
        Let's add a negative margin-top to pull it into the fade-out zone slightly.
      */}
      <div className="relative z-20">
        <InvitationContent />
      </div>
    </main>
  );
}
