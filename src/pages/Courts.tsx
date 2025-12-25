import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { StarIcon } from "lucide-react";

const API_URL = "http://localhost:5000"; // backend ka URL

interface Court {
  _id: string;
  name: string;
  location: string;
  price: number;
  category: string;
  images: string[];   // ✅ ab array
  description: string;
  rating: number;
  videos: string[];   // ✅ ab array
  available: boolean;
}

export default function Courts() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [videoUrl, setVideoUrl] = useState(""); 
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });

    const fetchCourts = async () => {
      try {
        const response = await axios.get<Court[]>(`${API_URL}/api/courts`);
        setCourts(response.data);
      } catch (error) {
        console.error("❌ Error fetching court data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourts();
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [courts]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-white">
        <p className="text-xl">Loading courts...</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#0F172A] pt-28 pb-16 px-4 sm:px-12 text-[#adef0e] -mt-20">
      <h1
        className="text-4xl sm:text-5xl font-extrabold text-center mb-20"
        data-aos="zoom-in"
      >
        Discover Our Padel Courts
      </h1>

      <div className="space-y-24">
        {courts.map((court, index) => (
          <div
            key={court._id}
            className={`flex flex-col lg:flex-row ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            } items-center gap-10`}
            data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
          >
            {/* Multiple Images (Carousel style simple) */}
            <div className="lg:w-1/2 w-full flex gap-3 overflow-x-auto pb-2">
              {court.images.map((img, i) => (
                <img
                  key={i}
                  src={`${API_URL}${img}`}
                  alt={`${court.name}-${i}`}
                  className="rounded-3xl w-[300px] h-[200px] object-cover flex-shrink-0 transform hover:scale-105 transition duration-300"
                />
              ))}
            </div>

            {/* Info */}
            <div className="lg:w-1/2 w-full space-y-5 text-white">
              <h2 className="text-3xl font-bold">{court.name}</h2>
              <p className="text-base leading-relaxed text-[#94A3B8]">
                {court.description}
              </p>
              <p className="text-xl font-semibold text-[#adef0e]">
                Rs {court.price}
              </p>

              {/* ⭐ Rating */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`w-5 h-5 ${
                      i < court.rating ? "text-yellow-400" : "text-gray-500"
                    }`}
                    fill={i < court.rating ? "currentColor" : "none"}
                  />
                ))}
                <span className="ml-2 text-sm text-[#94A3B8]">
                  ({court.rating}/5)
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 flex-wrap mt-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="bg-[#adef0e] text-black font-semibold hover:bg-[#cfff2e] transition-all"
                      onClick={() =>
                        setVideoUrl(court.videos.length ? `${API_URL}${court.videos[0]}` : "")
                      }
                    >
                      Watch Now
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl w-full bg-black">
                    <DialogTitle className="text-white">
                      {court.name} – Video Tour
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                      Watch a short video of {court.name} located in{" "}
                      {court.location}.
                    </DialogDescription>
                    {court.videos.map((vid, i) => (
                      <video key={i} controls width="100%" className="mt-4">
                        <source src={`${API_URL}${vid}`} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    ))}
                  </DialogContent>
                </Dialog>

                <Button
                  onClick={() => navigate("/booking")}
                  className="bg-transparent border border-[#adef0e] text-[#adef0e] hover:bg-[#adef0e] hover:text-black transition-all"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
