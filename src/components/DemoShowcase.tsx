import React, { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageSquare,
  Sparkles,
  Send,
  ChefHat,
  Camera,
  Loader2,
  Check,
} from "lucide-react";

type Step =
  | { id: "user1"; kind: "user"; text: string }
  | { id: "userPhoto"; kind: "photo"; caption: string }
  | { id: "aiTyping1"; kind: "typing" }
  | { id: "ai1"; kind: "ai"; text: string }
  | { id: "aiTyping2"; kind: "typing" }
  | {
      id: "recipe";
      kind: "recipe";
      title: string;
      prep: string;
      serves: string;
      ingredients: string[];
      steps: string[];
    };

// replace your TypewriterText with this
const TYPE_SPEED_MS = 26;

const TypewriterText: React.FC<{
  text: string;
  speed?: number;
  onDone?: () => void;
}> = ({ text, speed = TYPE_SPEED_MS, onDone }) => {
  const [out, setOut] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      const next = text.slice(0, i);
      setOut(next);
      if (i >= text.length) {
        clearInterval(id);
        // advance as soon as the typing actually finishes
        onDone?.();
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, onDone]);
  return <>{out}</>;
};

const DemoShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // playback
  const [playhead, setPlayhead] = useState(0);
  const [running, setRunning] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // optional pantry photo chosen by user
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  // Scripted conversation (correct order)
  const script = useMemo<Step[]>(
    () => [
      {
        id: "user1",
        kind: "user",
        text: "I wanna make haleem. i will send you a pictures of the ingredients i have, i want to make enough for 3 people",
      },
      {
        id: "userPhoto",
        kind: "photo",
        caption:
          "Photo of pantry (meat • wheat/barley • lentils • ghee • ginger • garlic • cinnamon • cardamom • cloves)",
      },
      { id: "aiTyping1", kind: "typing" },
      {
        id: "ai1",
        kind: "ai",
        text: "Awesome choice! I’ll tailor Haleem for 3 servings with what you have. I’ll check the pantry photo and put everything into simple steps.",
      },
      { id: "aiTyping2", kind: "typing" },
      {
        id: "recipe",
        kind: "recipe",
        title: "🥘 Haleem (3 Servings)",
        prep: "20 mins (active) • 90 mins (simmer)",
        serves: "3",
        ingredients: [
          "Meat (boneless beef/lamb/chicken): 500 g",
          "Cracked wheat or barley: 1/2 cup (about 100 g)",
          "Mixed lentils (any combo): 1/2 cup total",
          "Ghee: 2 tbsp (plus more for garnish, optional)",
          "Onion: 1 medium, thinly sliced (for fry & garnish)",
          "Ginger paste: 1 tbsp",
          "Garlic paste: 1 tbsp",
          "Cinnamon stick: 1",
          "Cardamom pods: 2",
          "Cloves: 2",
          "Red chili powder: 1–1.5 tsp (to taste)",
          "Turmeric: 1/4 tsp",
          "Salt: 1–1.25 tsp (to taste)",
          "Water/stock: ~4–5 cups total (add as needed)",
          "Fresh coriander + lemon wedges for serving",
        ],
        steps: [
          "Rinse grains & lentils. In a pot, cover with water and boil until very soft (30–40 min). Mash lightly—keep warm.",
          "In another pot: heat 1 tbsp ghee. Fry half the onions until golden; reserve for garnish.",
          "In the same pot, add 1 tbsp ghee, then ginger & garlic. Add whole spices (cinnamon, cardamom, cloves) for 30 sec.",
          "Add meat, chili powder, turmeric, and salt. Sear, then cover with ~2 cups water. Simmer until tender (30–45 min). Shred or break up meat.",
          "Combine shredded meat with the mashed grains/lentils. Add water/stock to reach a thick porridge consistency.",
          "Slow-simmer 15–20 min, stirring often so it doesn’t stick. Adjust salt/heat. Finish with a glug of ghee.",
          "Top with fried onions, coriander, and lemon. Serve hot. Optional: ginger julienne, green chilies.",
        ],
      },
    ],
    []
  );

  // Delay so typewriter finishes before next step
  const stepDelay = (s: Step): number => {
    switch (s.kind) {
      case "user":
      case "ai":
        return s.text.length * TYPE_SPEED_MS + 1; // buffer
      case "typing":
        return 2000; // brief bubble
      case "photo":
        return 4000;
      case "recipe":
        return 3000;
      default:
        return 2000;
    }
  };

  // Start when section is in view
  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting && !hasStarted) {
          setHasStarted(true);
          setRunning(true);
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [hasStarted]);

  // Autoplay sequence
  useEffect(() => {
    if (!running) return;
    if (playhead >= script.length) return;

    const current = script[playhead];
    const t = setTimeout(() => {
      setPlayhead((p) => Math.min(p + 1, script.length));
    }, stepDelay(current));

    // autoscroll during progression
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
    });

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playhead, running]);

  // Messages up to playhead
  const visible = script.slice(0, playhead);

  // --- FIX #1: hide typing bubble once the *next non-typing* (AI or Recipe) has appeared
  const shouldHideTyping = (typingIndex: number) => {
    // find the next NON-typing step after this typing bubble
    const nextNonTypingIndex = script.findIndex(
      (s, i) => i > typingIndex && s.kind !== "typing"
    );
    // if playhead has progressed past that next step, hide this typing bubble
    return nextNonTypingIndex !== -1 && playhead > nextNonTypingIndex;
  };

  const replay = () => {
    setRunning(false);
    setPlayhead(0);
    setTimeout(() => setRunning(true), 60);
  };

  const onPickPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoUrl(url);
  };

  // --- FIX #2: extra auto-scroll AFTER the recipe renders (it's tall)
  useEffect(() => {
    const prev = script[playhead - 1];
    if (!prev || prev.kind !== "recipe") return;
    // allow DOM to paint before measuring
    const id = setTimeout(() => {
      const el = scrollRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }, 80);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playhead]);

  return (
    <section
      id="demo-showcase"
      ref={sectionRef}
      className="py-24 gradient-demo relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/30">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary-foreground">
                Live Demo
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-primary-foreground">
              See KhaanaAI in Action
            </h2>
            <p className="text-lg text-dark-foreground/90 max-w-2xl mx-auto">
              Ask for Haleem, snap your pantry, get exact proportions for 3
              people.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Chat mockup */}
            <div className="animate-fade-in">
              <Card className="bg-card backdrop-blur-xl border-primary/20 shadow-2xl overflow-hidden max-w-2xl mx-auto">
                {/* Header */}
                <div className="bg-primary p-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                    <ChefHat className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      KhaanaAI Assistant
                    </h3>
                    <p className="text-white/80 text-sm">
                      Your personal desi cooking guide
                    </p>
                  </div>
                </div>

                {/* Messages */}
                <div
                  ref={scrollRef}
                  className="p-6 space-y-4 bg-background min-h-[550px] max-h-[550px] overflow-y-auto"
                  aria-live="polite"
                >
                  {visible.map((m, idx) => {
                    // hide lingering typing bubbles robustly
                    if (m.kind === "typing" && shouldHideTyping(idx))
                      return null;

                    if (m.kind === "user") {
                      return (
                        <div key={m.id} className="flex justify-end">
                          <div className="bg-secondary/20 text-foreground rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]">
                            <p className="text-sm">
                              <TypewriterText text={m.text} />
                            </p>
                          </div>
                        </div>
                      );
                    }

                    if (m.kind === "typing") {
                      return (
                        <div key={m.id} className="flex gap-3 items-start">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <ChefHat className="w-4 h-4 text-primary" />
                          </div>
                          <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin text-primary" />
                            <span className="text-sm text-muted-foreground">
                              KhaanaAI is typing…
                            </span>
                          </div>
                        </div>
                      );
                    }

                    if (m.kind === "ai") {
                      return (
                        <div key={m.id} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <ChefHat className="w-4 h-4 text-primary" />
                          </div>
                          <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                            <p className="text-sm text-foreground">
                              <TypewriterText text={m.text} />
                            </p>
                          </div>
                        </div>
                      );
                    }

                    if (m.kind === "photo") {
                      return (
                        <div key={m.id} className="flex justify-end">
                          <div className="bg-secondary/20 rounded-2xl rounded-tr-sm px-3 py-3 max-w-[80%]">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center">
                                <Camera className="w-4 h-4 text-primary" />
                              </div>
                              <p className="text-xs text-muted-foreground">
                                You sent a photo
                              </p>
                            </div>
                            {photoUrl ? (
                              <img
                                src={photoUrl}
                                alt="Pantry"
                                className="w-full h-28 object-cover rounded-xl border border-border"
                              />
                            ) : (
                              <div className="w-full h-28 rounded-xl bg-gradient-to-br from-amber-100 to-emerald-100 border border-border flex items-center justify-center">
                                <span className="text-xs text-muted-foreground">
                                  Pantry snapshot (placeholder)
                                </span>
                              </div>
                            )}
                            <p className="text-xs mt-2 text-foreground">
                              {m.caption}
                            </p>
                          </div>
                        </div>
                      );
                    }

                    // recipe card
                    return (
                      <div key={m.id} className="flex gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <ChefHat className="w-4 h-4 text-primary" />
                        </div>
                        <div className="bg-accent/10 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] border border-primary/10">
                          <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                            {m.title}
                          </h4>

                          <p className="text-sm text-muted-foreground mb-1">
                            <strong>Prep:</strong> {m.prep} &nbsp;•&nbsp;{" "}
                            <strong>Serves:</strong> {m.serves}
                          </p>

                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>Ingredients:</strong>
                          </p>
                          <ul className="list-disc list-inside text-sm text-muted-foreground mb-3 space-y-1">
                            {m.ingredients.map((it, i) => (
                              <li key={i}>{it}</li>
                            ))}
                          </ul>

                          <p className="text-sm text-muted-foreground mb-1">
                            <strong>Steps:</strong>
                          </p>
                          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                            {m.steps.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ol>

                          <div className="mt-3 flex items-center gap-2 text-xs text-emerald-600">
                            <Check className="w-4 h-4" />
                            Pantry matched ✅
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Input row (mock) */}
                <div className="p-4 bg-background border-t border-border">
                  <div className="flex gap-2 items-center">
                    <label
                      htmlFor="pantry-upload"
                      className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 flex items-center justify-center transition-colors cursor-pointer"
                      title="Upload pantry photo"
                    >
                      <Camera className="w-5 h-5 text-primary" />
                    </label>
                    <input
                      id="pantry-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={onPickPhoto}
                    />
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-3 rounded-full bg-muted border border-border focus:outline-none text-sm"
                      disabled
                    />
                    <button className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center transition-colors">
                      <Send className="w-5 h-5 text-white" />
                    </button>
                  </div>
                  {photoUrl && (
                    <p className="text-[11px] text-muted-foreground mt-2">
                      Photo selected. Tap <em>Replay demo</em> to preview it in
                      the chat.
                    </p>
                  )}
                </div>
              </Card>

              <div className="flex gap-3 mt-4 justify-center"></div>
            </div>

            {/* Feature bullets */}
            <div className="space-y-6 animate-fade-in-delay">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary-foreground">
                  Chat Your Way to Better Meals
                </h3>
                <p className="text-dark-foreground/80">
                  No complicated forms. Ask naturally, snap your pantry, and
                  KhaanaAI cooks up a plan.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "💬 Natural conversation — talk like you text and ask follow up questions",
                  "🌶️ Authentic desi recipes — no compromises",
                  "📷 Snap your pantry — get recipe ideas",
                  "🧑‍🍳 Ask away — your own personal cooking coach!",
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-lg bg-card/30 backdrop-blur-sm border border-primary/10 hover:border-primary/30 transition-colors"
                  >
                    <MessageSquare className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-primary-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Sign up for early access!
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoShowcase;
