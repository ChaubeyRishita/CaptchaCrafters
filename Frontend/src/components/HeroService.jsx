import { useEffect, useState } from "react";
import "./heroService.css";
import { Check, Copy, Headphones, Image, ShieldX, Text } from "lucide-react";
import { toast } from "sonner";
import { createSupabaseClient } from "../lib/supabase-client";

const HeroService = () => {
  const [captchaType, setCaptchaType] = useState(0);
  const [captchaURL, setCaptchaURL] = useState("");
  const [user, setUser] = useState(null);

  const supabase = createSupabaseClient();

  const fetchTextCaptcha = async (isRefresh = false) => {
    const route = isRefresh
      ? "/refresh-text-captcha"
      : "/generate-text-captcha";
    try {
      const response = await fetch(`http://localhost:5000${route}`, {
        headers: {
          Authorization: `Bearer ${user?.id}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch CAPTCHA");
      const data = await response.json();
      setCaptchaURL(data.container_html);
    } catch (error) {
      console.error("Error fetching CAPTCHA:", error);
    }
  };

  const verifyCaptcha = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      const response = await fetch(
        `http://localhost:5000/generate-text-captcha`,
        {
          method: "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${user?.id}`,
          },
        }
      );
      if (!response.ok) throw new Error("Failed to verify CAPTCHA");
      const data = await response.json();
      setCaptchaURL(data.container_html);
    } catch (error) {
      console.error("Error verifying CAPTCHA:", error);
    }
  };

  const fetchImageCaptcha = async () => {
    // e.preventDefault();
    try {
      // Fetch CAPTCHA data from the correct endpoint
      const response = await fetch(
        "http://localhost:5000/render-image-captcha-template",
        {
          headers: {
            Authorization: `Bearer ${user?.id}`,
          },
        }
      );
      if (!response.ok) throw new Error("Failed to fetch CAPTCHA");
      const data = await response.json();
      setCaptchaURL(data.container_img_html);
      if (!data.container_img_html.includes("error")) load_image_captcha();
    } catch (error) {
      console.error("Error fetching CAPTCHA:", error);
    }
  };

  const load_image_captcha = () => {
    let captchaCategory;
    let selectedImages = [];
    function load_image_Captcha() {
      fetch("http://localhost:5000/generate-image-captcha", {
        headers: {
          Authorization: `Bearer ${user.id}`,
        },
      })
        .then((response) => response.json())
        .then((data) => {
          captchaCategory = data.image_captcha_id;
          document.getElementById("sample-image").src = data.sample_image;

          const container = document.getElementById("image-captcha-container");
          container.innerHTML = "";
          selectedImages = [];
          data.captcha_images.forEach((imgPath) => {
            const img = document.createElement("img");
            img.src = imgPath;
            img.classList.add("captcha-image");
            img.onclick = () => toggleSelection(img, imgPath);
            container.appendChild(img);
          });
          document
            .querySelector("#verify_btn")
            .addEventListener("click", () => verify_image_Captcha());
          document
            .querySelector("#refresh_btn")
            .addEventListener("click", () => load_image_Captcha());
        });
    }

    function toggleSelection(img, imgPath) {
      if (img.classList.contains("selected")) {
        img.classList.remove("selected");
        selectedImages = selectedImages.filter((item) => item !== imgPath);
      } else {
        img.classList.add("selected");
        selectedImages.push(imgPath);
      }
    }

    function verify_image_Captcha() {
      fetch("http://localhost:5000/verify-image-captcha", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image_captcha_id: captchaCategory,
          user_selection: selectedImages,
        }),
      })
        .then((response) => response.json())
        .then((data) => {
          // alert(data.result);
          if (data.result.includes("Failed"))
            toast.error(data.result, { position: "top-right" });
          else toast.success(data.result, { position: "top-right" });
          load_image_Captcha();
        });
    }

    load_image_Captcha();
  };

  const fetchAudioCaptcha = async (isRefresh = false) => {
    const route = isRefresh
      ? "/refresh-audio-captcha"
      : "/generate-audio-captcha";
    try {
      const response = await fetch(`http://localhost:5000${route}`, {
        headers: {
          Authorization: `Bearer ${user?.id}`,
        },
      });
      if (!response.ok) throw new Error("Failed to fetch CAPTCHA");
      const data = await response.json();
      setCaptchaURL(data.container_audio_html);
    } catch (error) {
      console.error("Error fetching CAPTCHA:", error);
    }
  };

  const verifyAudioCaptcha = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData(e.target);
      const response = await fetch(
        `http://localhost:5000/generate-audio-captcha`,
        {
          method: "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${user?.id}`,
          },
        }
      );
      if (!response.ok) throw new Error("Failed to verify CAPTCHA");
      const data = await response.json();
      setCaptchaURL(data.container_audio_html);
    } catch (error) {
      console.error("Error verifying CAPTCHA:", error);
    }
  };

  const generateMaskedAPI = () => {
    const id = user?.id;
    return (
      id.slice(0, 2) +
      id.replaceAll(/[a-z0-9]/gim, "*") +
      id.slice(id.length - 2, id.length)
    );
  };

  useEffect(() => {
    if (!user) return;
    setCaptchaURL("");
    if (captchaType === 0) {
      fetchTextCaptcha();
    } else if (captchaType === 1) {
      fetchImageCaptcha();
    } else if (captchaType === 2) {
      fetchAudioCaptcha();
    }
  }, [captchaType, user]);

  useEffect(() => {
    if (captchaURL) {
      const refreshButton = document.querySelector("#refreshCaptchaButton");
      if (refreshButton) {
        refreshButton.onclick = () =>
          captchaType === 2 ? fetchAudioCaptcha(true) : fetchTextCaptcha(true);
      }
      const captchaForm = document.querySelector("#captchaForm");
      if (captchaForm) {
        captchaForm.onsubmit =
          captchaType === 2 ? verifyAudioCaptcha : verifyCaptcha;
      }
    }
  }, [captchaURL]);

  useEffect(() => {
    const fetchUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        setUser(user);
      } else {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  return (
    <div id="heroservice" className="pt-10 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          id="textCaptchaBox"
          onClick={() => setCaptchaType(0)}
          className={`flex gap-3 py-3 px-2 cursor-pointer flex-1 flex-col items-center bg-primary text-black relative border-4 ${
            captchaType == 0 ? "border-black" : ""
          }`}
        >
          <Text className="w-14 h-14 text-parrot" />
          <h3 className="text-4xl font-bold font-caveat">Text Captcha</h3>
          <p className="text-lg font-semibold text-center">
            Use text captcha for simpler and less secure sites
          </p>
          {captchaType == 0 && (
            <span className="inline-flex w-8 h-8 items-center justify-center absolute -top-4 -left-2 bg-white rounded-full border-[3px] border-black">
              <Check className="text-black" />
            </span>
          )}
        </div>
        <div
          id="imageCaptchaBox"
          onClick={() => setCaptchaType(1)}
          className={`flex gap-3 py-3 px-2 cursor-pointer flex-1 flex-col items-center bg-primary text-black relative border-4 ${
            captchaType == 1 ? "border-black" : ""
          }`}
        >
          <Image className="w-14 h-14 text-parrot" />
          <h3 className="text-4xl font-bold font-caveat">Image Captcha</h3>
          <p className="text-lg font-semibold text-center">
            Use image captcha for simpler and more secure sites
          </p>
          {captchaType == 1 && (
            <span className="inline-flex w-8 h-8 items-center justify-center absolute -top-4 -left-2 bg-white rounded-full border-[3px] border-black">
              <Check className="text-black" />
            </span>
          )}
        </div>
        <div
          id="audioCaptchaBox"
          onClick={() => setCaptchaType(2)}
          className={`flex gap-3 py-3 px-2 cursor-pointer flex-1 flex-col items-center bg-primary text-black relative border-4 ${
            captchaType == 2 ? "border-black" : ""
          }`}
        >
          <Headphones className="w-14 h-14 text-parrot" />
          <h3 className="text-4xl font-bold font-caveat">Audio Captcha</h3>
          <p className="text-base md:text-lg font-semibold text-center">
            Use audio captcha for simpler and more secure sites
          </p>
          {captchaType == 2 && (
            <span className="inline-flex w-8 h-8 items-center justify-center absolute -top-4 -left-2 bg-white rounded-full border-[3px] border-black">
              <Check className="text-black" />
            </span>
          )}
        </div>
      </div>

      <div id="demo">
        <h3 className="text-xl font-bold pt-5">
          Demo -{" "}
          <span className="text-parrot">
            {captchaType == 0 ? "Text" : captchaType == 1 ? "Image" : "Audio"}{" "}
            Captcha
          </span>
          {user && (
            <p className="font-semibold flex gap-5 mb-5">
              API Key:{" "}
              <span className="font-medium">{generateMaskedAPI()}</span>
              <span title="Copy" onClick={() => {navigator.clipboard.writeText(user.id); toast.success("API key copied",{position: "top-right"})}}>
                <Copy className="cursor-pointer" />
              </span>
            </p>
          )}
          {!user && (
            <p className="h-full bg-red-400 p-4 flex justify-center flex-col items-center gap-4">
              <ShieldX className="w-14 h-14" />
              <span className="text-2xl">Log In first to use APIs</span>
            </p>
          )}
        </h3>
        {captchaType === 0 && (
          <div>
            {/* <video src="/Video/textcaptcha.mp4" className="w-80 h-50" controls /> */}
            {captchaURL ? (
              // <img src={captchaURL} alt="CAPTCHA" />
              <div dangerouslySetInnerHTML={{ __html: captchaURL }}></div>
            ) : (
              user && <p>Loading CAPTCHA...</p>
            )}

            {/* Input necesaary or not */}
            {/* <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="Enter CAPTCHA"
              className="mt-2 p-2 border border-gray-400 rounded"
            /> */}
            {/* INput necessary or not */}

            {/* <button
              className="bg-purple-500 p-2 rounded-full"
              onClick={fetchCaptcha(true)}
            >
              <RefreshCw />
            </button>
            {captchaError && <p className="text-red-500 mt-2">{captchaError}</p>}
            {captchaSuccess && <p className="text-green-500 mt-2">{captchaSuccess}</p>} */}
          </div>
        )}
        {captchaType === 1 && (
          <div>
            {/* <video src="/Video/textcaptcha.mp4" className="w-80 h-50" controls /> */}
            {captchaURL ? (
              // <img src={captchaURL} alt="CAPTCHA" />
              <div dangerouslySetInnerHTML={{ __html: captchaURL }}></div>
            ) : (
              user && <p>Loading CAPTCHA...</p>
            )}

            {/* Input necesaary or not */}
            {/* <input
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              placeholder="Enter CAPTCHA"
              className="mt-2 p-2 border border-gray-400 rounded"
            /> */}
            {/* INput necessary or not */}

            {/* <button
              className="bg-purple-500 p-2 rounded-full"
              onClick={fetchCaptcha(true)}
            >
              <RefreshCw />
            </button>
            {captchaError && <p className="text-red-500 mt-2">{captchaError}</p>}
            {captchaSuccess && <p className="text-green-500 mt-2">{captchaSuccess}</p>} */}
          </div>
        )}
        {captchaType == 2 && (
          <div>
            {/* <span className="font-bold">Captcha: </span>
            <span>{captcha}</span><br/> */}
            {/* <button
              className="bg-purple-500 p-2 rounded-full"
              onClick={createCaptcha}
            >
              <RefreshCw />
            </button> */}
            {captchaURL ? (
              <div dangerouslySetInnerHTML={{ __html: captchaURL }}></div>
            ) : (
              user && <p>Loading CAPTCHA...</p>
            )}
          </div>
        )}
      </div>
      {/* <button
        className="bg-purple-500 p-2 rounded-full"
        onClick={createCaptcha}
      >
        <RefreshCw />
      </button> */}
    </div>
  );
};

export default HeroService;
