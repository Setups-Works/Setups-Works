import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { getSettings } from "@/lib/admin/records";

/** Jobs: shows that full-time roles are not open at the moment. */
export async function JobsNotice() {
  const { hiring } = await getSettings();
  return (
    <section className="section careers-block" id="jobs">
      <Reveal className="jobs-card" y={60}>
        <span className="jobs-ico"><Icon name="layers" /></span>
        <div>
          <h2 className="h3">Jobs</h2>
          <p>{hiring.jobsNote}</p>
        </div>
        <span className="jobs-badge">{hiring.jobsOpen ? "Open" : "Currently not open"}</span>
      </Reveal>
    </section>
  );
}
