import { useState, useEffect, createContext, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  School,
  Phone,
  BookOpen,
  X,
  Save,
  Check,
  Building,
  MapPin,
  Users,
  AlertCircle,
  FileText,
  Lock,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { getStates, getDistricts } from "../../api/schools";
import { signup } from "../../api/auth";
import { DISTRICT_CITIES } from "../../config/cities";
import { toast } from "sonner";

const inputStyleClass = "w-full rounded-xl border border-white/10 bg-white/5 py-2 px-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500/50 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all";
const selectStyleClass = "w-full rounded-xl border border-white/10 bg-white/5 py-2 px-3 text-sm text-white focus:border-blue-500/50 focus:bg-white/10 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all cursor-pointer";
const labelStyleClass = "text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 flex items-center gap-1";

const FormContext = createContext(null);

function FormField({ label, name, type = "text", placeholder, required, disabled = false }) {
  const context = useContext(FormContext);
  const formData = context?.formData || {};
  const handleInputChange = context?.handleInputChange || (() => {});
  
  return (
    <div className="space-y-1.5 text-left">
      <label className={labelStyleClass}>
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <input
        type={type}
        value={formData[name] || ""}
        onChange={(e) => handleInputChange(name, e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`${inputStyleClass} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      />
    </div>
  );
}

export default function Signup() {
  const navigate = useNavigate();
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [citiesList, setCitiesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [logoMockFile, setLogoMockFile] = useState(null);

  const [formData, setFormData] = useState({
    // Section 1: School Information
    school_name: "",
    school_code: "",
    school_type: "Co-Ed",
    affiliation_board: "CBSE",
    email: "",
    mobile: "",
    alternate_mobile: "",
    website: "",
    establishment_year: "",
    logo_url: "",

    // Section 2: Location Information
    state_id: "",
    district_id: "",
    city: "",
    taluka: "",
    pin_code: "",
    address: "",

    // Section 3: Principal Information
    principal_name: "",
    principal_email: "",
    principal_mobile: "",
    principal_qualification: "",

    // Section 4: School Admin Account
    admin_name: "",
    admin_email: "",
    admin_mobile: "",
    admin_username: "",
    admin_password: "",
    admin_confirm_password: "",

    // Section 5: School Strength
    student_count: "",
    boys_count: "",
    girls_count: "",
    teacher_count: "",
    male_teachers_count: "",
    female_teachers_count: "",
    non_teaching_staff_count: "",

    // Section 6: Infrastructure
    classrooms_count: "",
    labs_count: "",
    computer_labs_count: "",
    library_available: false,
    playground_available: false,
    smart_classrooms_count: "",
    auditorium_available: false,
    transport_available: false,

    // Section 7: Additional Details
    description: "",
    achievements: "",
    facebook_url: "",
    instagram_url: "",
    youtube_url: "",
    notes: "",
  });

  useEffect(() => {
    async function loadLocations() {
      try {
        const [statesRes, districtsRes] = await Promise.all([
          getStates(),
          getDistricts()
        ]);
        if (statesRes.success) setStates(statesRes.data || []);
        if (districtsRes.success) setDistricts(districtsRes.data || []);
      } catch (err) {
        toast.error("Failed to load geographic regions");
      } finally {
        setLoading(false);
      }
    }
    loadLocations();
  }, []);

  // Cascading dropdown logic: filter districts based on selected state ID
  const filteredDistricts = districts.filter(
    (d) => !formData.state_id || Number(d.state_id) === Number(formData.state_id)
  );

  // Load cities based on chosen district
  useEffect(() => {
    if (formData.district_id) {
      const selectedDist = districts.find(d => String(d.id) === String(formData.district_id));
      if (selectedDist) {
        const cities = DISTRICT_CITIES[selectedDist.district_name] || [];
        setCitiesList(cities);
      } else {
        setCitiesList([]);
      }
    } else {
      setCitiesList([]);
    }
  }, [formData.district_id, districts]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      
      // Auto-calculate totals
      if (field === "boys_count" || field === "girls_count") {
        const boys = parseInt(field === "boys_count" ? value : prev.boys_count, 10) || 0;
        const girls = parseInt(field === "girls_count" ? value : prev.girls_count, 10) || 0;
        updated.student_count = String(boys + girls);
      }
      
      if (field === "male_teachers_count" || field === "female_teachers_count") {
        const male = parseInt(field === "male_teachers_count" ? value : prev.male_teachers_count, 10) || 0;
        const female = parseInt(field === "female_teachers_count" ? value : prev.female_teachers_count, 10) || 0;
        updated.teacher_count = String(male + female);
      }

      // Auto-fill username if admin email is entered
      if (field === "admin_email") {
        updated.admin_username = value.split("@")[0] || "";
      }

      return updated;
    });
  };

  const validatePassword = (password) => {
    if (password.length < 8) return "Password must be at least 8 characters long";
    if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter";
    if (!/[0-9]/.test(password)) return "Password must contain at least one number";
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) return "Password must contain at least one special character";
    return null;
  };

  const validateStep = (s) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    
    if (s === 1) {
      if (!formData.school_name.trim()) return "School Name is required";
      if (!formData.school_code.trim()) return "School Code is required";
      if (!formData.email.trim()) return "School Email is required";
      if (!emailRegex.test(formData.email)) return "Invalid School Email format";
      if (!formData.mobile.trim()) return "School Contact Number is required";
      if (!phoneRegex.test(formData.mobile.replace(/\D/g, ''))) return "School Contact Number must be a 10-digit number";
      if (formData.alternate_mobile && !phoneRegex.test(formData.alternate_mobile.replace(/\D/g, ''))) return "Alternate Contact Number must be a 10-digit number";
      if (formData.establishment_year) {
        const year = parseInt(formData.establishment_year, 10);
        const currentYear = new Date().getFullYear();
        if (isNaN(year) || year < 1800 || year > currentYear) return `Establishment Year must be between 1800 and ${currentYear}`;
      }
    }
    
    if (s === 2) {
      if (!formData.state_id) return "State selection is required";
      if (!formData.district_id) return "District selection is required";
      if (!formData.city) return "City is required";
      if (!formData.pin_code.trim()) return "PIN Code is required";
      if (!/^[0-9]{6}$/.test(formData.pin_code.trim())) return "PIN Code must be a 6-digit number";
      if (!formData.address.trim()) return "Full Address is required";
    }
    
    if (s === 3) {
      if (!formData.principal_name.trim()) return "Principal Name is required";
      if (!formData.principal_email.trim()) return "Principal Email is required";
      if (!emailRegex.test(formData.principal_email)) return "Invalid Principal Email format";
      if (!formData.principal_mobile.trim()) return "Principal Contact Number is required";
      if (!phoneRegex.test(formData.principal_mobile.replace(/\D/g, ''))) return "Principal Contact Number must be a 10-digit number";
    }
    
    if (s === 4) {
      if (!formData.admin_name.trim()) return "Admin Name is required";
      if (!formData.admin_email.trim()) return "Admin Email is required";
      if (!emailRegex.test(formData.admin_email)) return "Invalid Admin Email format";
      if (!formData.admin_mobile.trim()) return "Admin Mobile Number is required";
      if (!phoneRegex.test(formData.admin_mobile.replace(/\D/g, ''))) return "Admin Mobile Number must be a 10-digit number";
      if (!formData.admin_password) return "Password is required";
      
      const pwdError = validatePassword(formData.admin_password);
      if (pwdError) return pwdError;
      
      if (formData.admin_password !== formData.admin_confirm_password) return "Passwords do not match";
    }
    
    if (s === 5) {
      const numFields = ['boys_count', 'girls_count', 'male_teachers_count', 'female_teachers_count', 'non_teaching_staff_count'];
      for (const field of numFields) {
        if (formData[field]) {
          const val = parseInt(formData[field], 10);
          if (isNaN(val) || val < 0) return `${field.replace('_count', '').replace('_', ' ')} count must be a non-negative number`;
        }
      }
    }
    
    if (s === 6) {
      const numFields = ['classrooms_count', 'labs_count', 'computer_labs_count', 'smart_classrooms_count'];
      for (const field of numFields) {
        if (formData[field]) {
          const val = parseInt(formData[field], 10);
          if (isNaN(val) || val < 0) return `${field.replace('_count', '').replace('_', ' ')} count must be a non-negative number`;
        }
      }
    }
    
    return null;
  };

  const handleNext = () => {
    const error = validateStep(step);
    if (error) {
      toast.error(error);
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    const error = validateStep(step);
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setIsSubmitting(true);
      const payload = {
        schoolName: formData.school_name,
        school_name: formData.school_name,
        school_code: formData.school_code,
        school_type: formData.school_type,
        affiliation_board: formData.affiliation_board,
        email: formData.email,
        mobile: formData.mobile,
        alternate_mobile: formData.alternate_mobile || undefined,
        website: formData.website || undefined,
        establishment_year: formData.establishment_year ? parseInt(formData.establishment_year, 10) : undefined,
        logo_url: formData.logo_url || undefined,
        districtId: parseInt(formData.district_id, 10),
        district_id: parseInt(formData.district_id, 10),
        city: formData.city,
        taluka: formData.taluka || undefined,
        pin_code: formData.pin_code,
        address: formData.address,
        principal_name: formData.principal_name,
        principal_email: formData.principal_email,
        principal_mobile: formData.principal_mobile,
        principal_qualification: formData.principal_qualification || undefined,
        admin_name: formData.admin_name,
        admin_email: formData.admin_email,
        admin_mobile: formData.admin_mobile,
        password: formData.admin_password,
        admin_password: formData.admin_password,
        student_count: formData.student_count ? parseInt(formData.student_count, 10) : 0,
        boys_count: formData.boys_count ? parseInt(formData.boys_count, 10) : 0,
        girls_count: formData.girls_count ? parseInt(formData.girls_count, 10) : 0,
        teacher_count: formData.teacher_count ? parseInt(formData.teacher_count, 10) : 0,
        male_teachers_count: formData.male_teachers_count ? parseInt(formData.male_teachers_count, 10) : 0,
        female_teachers_count: formData.female_teachers_count ? parseInt(formData.female_teachers_count, 10) : 0,
        non_teaching_staff_count: formData.non_teaching_staff_count ? parseInt(formData.non_teaching_staff_count, 10) : 0,
        classrooms_count: formData.classrooms_count ? parseInt(formData.classrooms_count, 10) : 0,
        labs_count: formData.labs_count ? parseInt(formData.labs_count, 10) : 0,
        computer_labs_count: formData.computer_labs_count ? parseInt(formData.computer_labs_count, 10) : 0,
        library_available: formData.library_available ? 1 : 0,
        playground_available: formData.playground_available ? 1 : 0,
        smart_classrooms_count: formData.smart_classrooms_count ? parseInt(formData.smart_classrooms_count, 10) : 0,
        auditorium_available: formData.auditorium_available ? 1 : 0,
        transport_available: formData.transport_available ? 1 : 0,
        description: formData.description || undefined,
        achievements: formData.achievements || undefined,
        facebook_url: formData.facebook_url || undefined,
        instagram_url: formData.instagram_url || undefined,
        youtube_url: formData.youtube_url || undefined,
        notes: formData.notes || undefined,
      };

      const res = await signup(payload);
      if (res.success) {
        setShowSuccess(true);
        toast.success("Account created! Onboarding request submitted.");
        setTimeout(() => {
          setShowSuccess(false);
          navigate("/login");
        }, 1500);
      } else {
        toast.error(res.message || "Signup failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepsList = [
    "School Info",
    "Location",
    "Principal",
    "Admin Account",
    "Strength",
    "Infrastructure",
    "Additional"
  ];



  return (
    <FormContext.Provider value={{ formData, handleInputChange }}>
      <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur-2xl transition-all duration-300 w-full"
      style={{
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-white bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          School Registration Wizard
        </h2>
        <p className="mt-1.5 text-xs text-slate-400">
          Onboard your institution into the Global Discovery Schools network
        </p>
      </div>

      {loading ? (
        <div className="py-8 text-center text-xs text-slate-400 animate-pulse">
          Loading geography configuration options...
        </div>
      ) : (
        <div className="space-y-6">
          {/* Steps Progress Indicator */}
          <div className="flex items-center justify-between mb-6 overflow-x-auto pb-3 pt-1 px-1 gap-4 border-b border-white/10 scrollbar-thin">
            {stepsList.map((stepName, index) => {
              const stepNumber = index + 1;
              const isActive = step === stepNumber;
              const isCompleted = step > stepNumber;
              return (
                <div key={stepName} className="flex items-center gap-2 min-w-fit">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isActive
                        ? "bg-blue-500 text-white ring-4 ring-blue-500/20"
                        : isCompleted
                        ? "bg-emerald-500 text-white"
                        : "bg-white/5 border border-white/10 text-slate-400"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : stepNumber}
                  </div>
                  <span
                    className={`text-[12px] font-semibold ${
                      isActive ? "text-white" : "text-slate-400"
                    }`}
                  >
                    {stepName}
                  </span>
                  {index < stepsList.length - 1 && (
                    <div className="w-4 h-[1px] bg-white/10 ml-2" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Success Notification */}
          {showSuccess && (
            <div className="mb-4 px-4 py-3 rounded-xl flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 animate-fade-in">
              <div className="w-5 h-5 rounded-full flex items-center justify-center bg-emerald-500">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-semibold text-emerald-400">
                Registration completed successfully! Redirecting...
              </span>
            </div>
          )}

          <form onSubmit={handleSignupSubmit} className="space-y-6">
            
            {/* STEP 1: School Information */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-blue-500/10">
                    <School className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 1: School Information</h3>
                    <p className="text-xs text-slate-400">Provide official identity and contact details</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="School Name" name="school_name" placeholder="e.g. Navyug Vidyalaya" required />
                  <FormField label="School Code" name="school_code" placeholder="e.g. GDS-KA-01" required />
                  
                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>School Type</label>
                    <select
                      value={formData.school_type}
                      onChange={(e) => handleInputChange("school_type", e.target.value)}
                      className={selectStyleClass}
                    >
                      <option value="Co-Ed" className="bg-[#121829] text-white">Co-Educational</option>
                      <option value="Girls Only" className="bg-[#121829] text-white">Girls Only</option>
                      <option value="Boys Only" className="bg-[#121829] text-white">Boys Only</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>Affiliation Board</label>
                    <select
                      value={formData.affiliation_board}
                      onChange={(e) => handleInputChange("affiliation_board", e.target.value)}
                      className={selectStyleClass}
                    >
                      <option value="CBSE" className="bg-[#121829] text-white">CBSE</option>
                      <option value="ICSE" className="bg-[#121829] text-white">ICSE</option>
                      <option value="State Board" className="bg-[#121829] text-white">State Board</option>
                      <option value="IB" className="bg-[#121829] text-white">International Baccalaureate (IB)</option>
                    </select>
                  </div>

                  <FormField label="School General Email" name="email" type="email" placeholder="info@school.com" required />
                  <FormField label="Contact Number" name="mobile" type="tel" placeholder="10-digit number" required />
                  <FormField label="Alternate Contact Number" name="alternate_mobile" type="tel" placeholder="10-digit number" />
                  <FormField label="School Website" name="website" type="url" placeholder="https://www.school.com" />
                  <FormField label="Establishment Year" name="establishment_year" type="number" placeholder="e.g. 1995" />
                  
                  <div className="space-y-1.5 md:col-span-2 text-left">
                    <label className={labelStyleClass}>School Logo</label>
                    <div 
                      className="border border-dashed border-white/10 rounded-xl p-4 text-center cursor-pointer hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-2"
                      onClick={() => {
                        setLogoMockFile("logo_selected.png");
                        handleInputChange("logo_url", "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=80&fit=crop");
                      }}
                    >
                      <Building className="w-5 h-5 text-slate-400" />
                      <span className="text-xs text-slate-400 font-medium">
                        {logoMockFile ? `Selected: ${logoMockFile} (Click to change)` : "Click to select or upload school logo"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Location Information */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-emerald-500/10">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 2: Location Information</h3>
                    <p className="text-xs text-slate-400">Provide geographical address details</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>State <span className="text-red-400">*</span></label>
                    <select
                      value={formData.state_id}
                      onChange={(e) => {
                        handleInputChange("state_id", e.target.value);
                        handleInputChange("district_id", "");
                        handleInputChange("city", "");
                      }}
                      required
                      className={selectStyleClass}
                    >
                      <option value="" className="bg-[#121829] text-slate-400">Select State</option>
                      {states.map((st) => (
                        <option key={st.id} value={st.id} className="bg-[#121829] text-white">
                          {st.state_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>District <span className="text-red-400">*</span></label>
                    <select
                      value={formData.district_id}
                      onChange={(e) => {
                        handleInputChange("district_id", e.target.value);
                        handleInputChange("city", "");
                      }}
                      required
                      disabled={!formData.state_id}
                      className={selectStyleClass}
                    >
                      <option value="" className="bg-[#121829] text-slate-400">Select District</option>
                      {filteredDistricts.map((dist) => (
                        <option key={dist.id} value={dist.id} className="bg-[#121829] text-white">
                          {dist.district_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>City <span className="text-red-400">*</span></label>
                    <select
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                      disabled={!formData.district_id}
                      className={selectStyleClass}
                    >
                      <option value="" className="bg-[#121829] text-slate-400">Select City</option>
                      {citiesList.map((cityOpt) => (
                        <option key={cityOpt} value={cityOpt} className="bg-[#121829] text-white">
                          {cityOpt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <FormField label="Taluka / Block" name="taluka" placeholder="e.g. Whitefield" />
                  <FormField label="PIN Code" name="pin_code" placeholder="e.g. 560066" required />
                  
                  <div className="space-y-1.5 md:col-span-2 text-left">
                    <label className={labelStyleClass}>Full Address <span className="text-red-400">*</span></label>
                    <textarea
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Street name, landmark details..."
                      required
                      rows={3}
                      className={`${inputStyleClass} resize-none`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Principal Information */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-amber-500/10">
                    <Phone className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 3: Principal Information</h3>
                    <p className="text-xs text-slate-400">Principal leadership contact credentials</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Principal Name" name="principal_name" placeholder="Dr. / Mr. / Mrs." required />
                  <FormField label="Principal Email" name="principal_email" type="email" placeholder="principal@school.com" required />
                  <FormField label="Principal Mobile Number" name="principal_mobile" type="tel" placeholder="10-digit number" required />
                  <FormField label="Principal Qualification" name="principal_qualification" placeholder="e.g. Ph.D in Education" />
                </div>
              </div>
            )}

            {/* STEP 4: School Admin Account */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-violet-500/10">
                    <Lock className="w-4 h-4 text-violet-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 4: School Admin Account</h3>
                    <p className="text-xs text-slate-400">Create login credentials for school portal admin</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField label="Admin Name" name="admin_name" placeholder="Full name of admin" required />
                  <FormField label="Admin Email" name="admin_email" type="email" placeholder="admin@school.com" required />
                  <FormField label="Admin Mobile" name="admin_mobile" type="tel" placeholder="10-digit number" required />
                  <FormField label="Username (Auto-derived)" name="admin_username" placeholder="Username" disabled required />
                  <FormField label="Password" name="admin_password" type="password" placeholder="Strong password" required />
                  <FormField label="Confirm Password" name="admin_confirm_password" type="password" placeholder="Re-enter password" required />
                </div>

                <div className="p-3.5 rounded-xl bg-violet-500/5 border border-violet-500/20 text-xs text-slate-400 space-y-1 text-left">
                  <span className="font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 text-violet-400" /> Password Requirements:
                  </span>
                  <ul className="list-disc pl-5 space-y-0.5 text-slate-500">
                    <li>At least 8 characters long</li>
                    <li>Contain one uppercase letter (A-Z) and one lowercase letter (a-z)</li>
                    <li>Contain at least one numeric digit (0-9)</li>
                    <li>Contain at least one special character (e.g. !, @, #, $, %)</li>
                  </ul>
                </div>
              </div>
            )}

            {/* STEP 5: School Strength */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-500/10">
                    <Users className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 5: School Strength</h3>
                    <p className="text-xs text-slate-400">Student enrollment and faculty counts</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="border border-white/10 p-4 rounded-xl space-y-4">
                    <h4 className="text-xs font-bold text-cyan-400 text-left">Student Statistics</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <FormField label="Boys Count" name="boys_count" type="number" placeholder="e.g. 250" />
                      <FormField label="Girls Count" name="girls_count" type="number" placeholder="e.g. 200" />
                      <FormField label="Total Students (Auto-sum)" name="student_count" type="number" placeholder="Total" disabled />
                    </div>
                  </div>

                  <div className="border border-white/10 p-4 rounded-xl space-y-4">
                    <h4 className="text-xs font-bold text-cyan-400 text-left">Faculty & Staff Statistics</h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <FormField label="Male Teachers" name="male_teachers_count" type="number" placeholder="e.g. 15" />
                      <FormField label="Female Teachers" name="female_teachers_count" type="number" placeholder="e.g. 25" />
                      <FormField label="Total Teachers (Auto-sum)" name="teacher_count" type="number" placeholder="Total" disabled />
                      <FormField label="Non-Teaching Staff" name="non_teaching_staff_count" type="number" placeholder="e.g. 8" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: School Infrastructure */}
            {step === 6 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-teal-500/10">
                    <BookOpen className="w-4 h-4 text-teal-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 6: School Infrastructure</h3>
                    <p className="text-xs text-slate-400">Classrooms and resources counts</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <FormField label="Number of Classrooms" name="classrooms_count" type="number" placeholder="e.g. 24" />
                    <FormField label="Number of Labs" name="labs_count" type="number" placeholder="e.g. 3" />
                    <FormField label="Number of Computer Labs" name="computer_labs_count" type="number" placeholder="e.g. 2" />
                    <FormField label="Smart Classrooms Count" name="smart_classrooms_count" type="number" placeholder="e.g. 5" />
                  </div>

                  <div className="space-y-4 border border-white/10 p-4 rounded-xl flex flex-col justify-center text-left">
                    <h4 className="text-xs font-bold text-teal-400 mb-2">Available Amenities</h4>
                    
                    <div className="flex items-center justify-between py-1">
                      <span className="text-xs text-slate-300 font-semibold">Library Available</span>
                      <input
                        type="checkbox"
                        checked={formData.library_available}
                        onChange={(e) => handleInputChange("library_available", e.target.checked)}
                        className="w-4 h-4 cursor-pointer accent-blue-500"
                      />
                    </div>

                    <div className="flex items-center justify-between py-1 border-t border-white/10">
                      <span className="text-xs text-slate-300 font-semibold">Playground Available</span>
                      <input
                        type="checkbox"
                        checked={formData.playground_available}
                        onChange={(e) => handleInputChange("playground_available", e.target.checked)}
                        className="w-4 h-4 cursor-pointer accent-blue-500"
                      />
                    </div>

                    <div className="flex items-center justify-between py-1 border-t border-white/10">
                      <span className="text-xs text-slate-300 font-semibold">Auditorium Available</span>
                      <input
                        type="checkbox"
                        checked={formData.auditorium_available}
                        onChange={(e) => handleInputChange("auditorium_available", e.target.checked)}
                        className="w-4 h-4 cursor-pointer accent-blue-500"
                      />
                    </div>

                    <div className="flex items-center justify-between py-1 border-t border-white/10">
                      <span className="text-xs text-slate-300 font-semibold">Transport Facility Available</span>
                      <input
                        type="checkbox"
                        checked={formData.transport_available}
                        onChange={(e) => handleInputChange("transport_available", e.target.checked)}
                        className="w-4 h-4 cursor-pointer accent-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 7: Additional Details */}
            {step === 7 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-indigo-500/10">
                    <FileText className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-sm font-bold text-white">Section 7: Additional Details</h3>
                    <p className="text-xs text-slate-400">School description and social coordinates</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>School Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Summary of school culture, goals, history..."
                      rows={2}
                      className={`${inputStyleClass} resize-none`}
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>Achievements</label>
                    <textarea
                      value={formData.achievements}
                      onChange={(e) => handleInputChange("achievements", e.target.value)}
                      placeholder="Key milestones, awards, outstanding performance logs..."
                      rows={2}
                      className={`${inputStyleClass} resize-none`}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField label="Facebook Page Link" name="facebook_url" type="url" placeholder="https://facebook.com/school" />
                    <FormField label="Instagram Handle Link" name="instagram_url" type="url" placeholder="https://instagram.com/school" />
                    <FormField label="YouTube Channel Link" name="youtube_url" type="url" placeholder="https://youtube.com/school" />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className={labelStyleClass}>Internal Notes (Visible only to admins)</label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => handleInputChange("notes", e.target.value)}
                      placeholder="Extra remarks or verification guidelines..."
                      rows={2}
                      className={`${inputStyleClass} resize-none`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Stepper controls */}
            <div className="flex items-center gap-3 justify-end border-t border-white/10 pt-4 mt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all cursor-pointer border border-white/10 text-white bg-white/5 py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 rounded-xl text-sm font-semibold hover:bg-white/10 transition-all cursor-pointer border border-white/10 text-slate-400 bg-white/5 py-2 px-4 disabled:opacity-50"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              )}

              {step < stepsList.length ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer border-0 py-2 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md shadow-blue-500/10"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 cursor-pointer border-0 py-2 px-4 bg-gradient-to-r from-emerald-500 to-teal-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-emerald-500/10"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Create Account
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-blue-400 hover:text-blue-300 hover:underline">Sign in</Link>
      </p>
    </motion.div>
  </FormContext.Provider>
  );
}
