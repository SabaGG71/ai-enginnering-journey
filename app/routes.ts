import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("ka", "routes/ka.tsx"),
  route("job", "routes/job.tsx"),
  route("ka/job", "routes/kajob.tsx"),
] satisfies RouteConfig;
