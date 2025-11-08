uniform float uTime;
uniform vec3 uColor;

varying vec3 vPosition;
varying vec3 vNormal;


void main()
{
    // Normal
    vec3 normal = normalize(vNormal);
    if(!gl_FrontFacing)
        normal *= -1.0;
    

    //Stripes
    float Stripes = mod((vPosition.y - uTime * 0.02) * 20.0, 1.0);
    Stripes = pow(Stripes, 3.0);

    //Fresnel 
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    float fresnel = dot(viewDirection, vNormal) + 1.0;
    fresnel = pow(fresnel, 2.0);

    //Falloff
    float falloff = smoothstep(0.8, 0.0, fresnel);

    //Holographic 
    float holographic = Stripes * fresnel;
    holographic += fresnel * 1.25;
    holographic *= falloff;

    //Final Color
    gl_FragColor = vec4(uColor, holographic);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

}