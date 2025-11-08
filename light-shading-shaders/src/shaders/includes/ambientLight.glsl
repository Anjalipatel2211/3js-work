vec3 amnbientLight (vec3 lightColor, float lightIntensity)
{
    // Ambient light is a constant color
    return lightColor * lightIntensity;
}
